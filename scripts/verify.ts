/**
 * Bun-native verification harness (plan §9).
 *
 * Playwright's browser launch and connectOverCDP both hang/crash under Bun, so
 * this drives chrome-headless-shell directly over raw CDP using Bun's native
 * WebSocket. It mirrors tests/smoke.spec.ts (the canonical Playwright suite,
 * which runs once Node is available / in CI / on Vercel).
 *
 * Checks per route: HTTP 200, exactly one <h1>, all in-page anchor targets
 * exist, public pages don't link to /model, /model is noindex, reduced-motion
 * reveals content, and axe has no serious/critical violations. Writes full-page
 * screenshots at 360 / 768 / 1440 to test-results/screens.
 */
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import fs from "node:fs";
import path from "node:path";

const BASE = "http://localhost:3000";
const CDP_PORT = 9222;
const binDir = path.join(process.cwd(), ".browsers/chrome-headless-shell-mac-arm64");
const bin = path.join(binDir, "chrome-headless-shell");
const axeSource = fs.readFileSync(path.join(process.cwd(), "node_modules/axe-core/axe.min.js"), "utf8");

const routes = [
  { path: "/", name: "mobile", public: true },
  { path: "/engineering", name: "engineering", public: true },
  { path: "/model", name: "model", public: false },
];
const widths = [360, 768, 1440];
const heights: Record<number, number> = { 360: 800, 768: 1024, 1440: 900 };

type Fail = { route: string; check: string; detail: string };
const failures: Fail[] = [];
const note = (route: string, check: string, ok: boolean, detail = "") => {
  console.log(`  ${ok ? "✓" : "✗"} ${check}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures.push({ route, check, detail });
};

// ---- Minimal CDP client over a flattened session ------------------------
type CdpResult = Record<string, unknown>;

class CDP {
  private ws!: WebSocket;
  private id = 0;
  private pending = new Map<
    number,
    { resolve: (v: CdpResult) => void; reject: (e: Error) => void }
  >();
  private waiters: { method: string; sessionId?: string; resolve: () => void }[] = [];

  async connect() {
    const ver = await (await fetch(`http://localhost:${CDP_PORT}/json/version`)).json();
    this.ws = new WebSocket(ver.webSocketDebuggerUrl);
    await new Promise<void>((res, rej) => {
      this.ws.addEventListener("open", () => res());
      this.ws.addEventListener("error", (e) => rej(e));
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id != null && this.pending.has(msg.id)) {
        const p = this.pending.get(msg.id)!;
        this.pending.delete(msg.id);
        if (msg.error) p.reject(new Error(msg.error.message));
        else p.resolve(msg.result);
      } else if (msg.method) {
        this.waiters = this.waiters.filter((w) => {
          if (w.method === msg.method && (!w.sessionId || w.sessionId === msg.sessionId)) {
            w.resolve();
            return false;
          }
          return true;
        });
      }
    });
  }

  send(
    method: string,
    params: Record<string, unknown> = {},
    sessionId?: string,
  ): Promise<CdpResult> {
    const id = ++this.id;
    const payload: {
      id: number;
      method: string;
      params: Record<string, unknown>;
      sessionId?: string;
    } = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    this.ws.send(JSON.stringify(payload));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }

  waitFor(method: string, sessionId: string, timeoutMs = 10_000): Promise<void> {
    return Promise.race([
      new Promise<void>((resolve) => this.waiters.push({ method, sessionId, resolve })),
      sleep(timeoutMs),
    ]);
  }

  close() {
    this.ws.close();
  }
}

async function ensureBrowser(): Promise<() => void> {
  try {
    const r = await fetch(`http://localhost:${CDP_PORT}/json/version`);
    if (r.ok) return () => {};
  } catch {}
  const child = spawn(
    bin,
    [
      "--headless",
      "--no-sandbox",
      "--in-process-gpu",
      `--remote-debugging-port=${CDP_PORT}`,
      "--user-data-dir=/tmp/chs-verify",
    ],
    { cwd: binDir, detached: true, stdio: "ignore" },
  );
  child.unref();
  for (let i = 0; i < 40; i++) {
    try {
      if ((await fetch(`http://localhost:${CDP_PORT}/json/version`)).ok) break;
    } catch {}
    await sleep(500);
  }
  return () => {
    try {
      if (child.pid) process.kill(child.pid, "SIGTERM");
    } catch {}
  };
}

async function evaluate(
  cdp: CDP,
  sessionId: string,
  expression: string,
  awaitPromise = false,
): Promise<unknown> {
  const res = (await cdp.send(
    "Runtime.evaluate",
    { expression, returnByValue: true, awaitPromise },
    sessionId,
  )) as {
    result: { value: unknown };
    exceptionDetails?: { exception?: { description?: string } };
  };
  if (res.exceptionDetails) {
    throw new Error(res.exceptionDetails.exception?.description ?? "evaluate failed");
  }
  return res.result.value;
}

async function evalString(cdp: CDP, sessionId: string, expr: string, awaitPromise = false) {
  return String(await evaluate(cdp, sessionId, expr, awaitPromise));
}

async function newPage(cdp: CDP): Promise<{ sessionId: string; targetId: string }> {
  const { targetId } = (await cdp.send("Target.createTarget", { url: "about:blank" })) as {
    targetId: string;
  };
  const { sessionId } = (await cdp.send("Target.attachToTarget", {
    targetId,
    flatten: true,
  })) as { sessionId: string };
  await cdp.send("Page.enable", {}, sessionId);
  await cdp.send("Runtime.enable", {}, sessionId);
  return { sessionId, targetId };
}

async function goto(cdp: CDP, sessionId: string, url: string) {
  const loaded = cdp.waitFor("Page.loadEventFired", sessionId, 15_000);
  await cdp.send("Page.navigate", { url }, sessionId);
  await loaded;
}

async function main() {
  const screensDir = "test-results/screens";
  fs.mkdirSync(screensDir, { recursive: true });

  const stop = await ensureBrowser();
  const cdp = new CDP();
  await cdp.connect();

  for (const route of routes) {
    console.log(`\n${route.name} (${route.path})`);

    // HTTP status (direct fetch).
    const res = await fetch(BASE + route.path);
    note(route.name, "returns 200", res.status === 200, `status ${res.status}`);

    const { sessionId, targetId } = await newPage(cdp);
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440, height: 900, deviceScaleFactor: 1, mobile: false,
    }, sessionId);
    await goto(cdp, sessionId, BASE + route.path);
    await sleep(2200); // reveal + fallback

    const h1 = await evaluate(cdp, sessionId, "document.querySelectorAll('h1').length");
    note(route.name, "exactly one h1", h1 === 1, `found ${h1}`);

    const missing = await evalString(
      cdp,
      sessionId,
      `JSON.stringify([...document.querySelectorAll('a[href^="#"]')]
        .map(a=>a.getAttribute('href')).filter(h=>h&&h!=='#')
        .filter(h=>!document.getElementById(h.slice(1))))`,
    );
    const missingArr = JSON.parse(missing) as string[];
    note(route.name, "all anchor targets exist", missingArr.length === 0, missingArr.join(", "));

    if (route.public) {
      const modelLinks = await evaluate(
        cdp, sessionId, `document.querySelectorAll('a[href*="/model"]').length`,
      );
      note(route.name, "no link to /model", modelLinks === 0, `${modelLinks} found`);
    } else {
      const robots = await evalString(
        cdp, sessionId, `document.querySelector('meta[name="robots"]')?.content ?? ""`,
      );
      note(route.name, "is noindex", robots.includes("noindex"), robots);
    }

    // Reduced motion: all [data-reveal] opacity 1.
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    }, sessionId);
    await goto(cdp, sessionId, BASE + route.path);
    await sleep(300);
    const opacities = await evalString(
      cdp, sessionId,
      `JSON.stringify([...document.querySelectorAll('[data-reveal]')].map(e=>getComputedStyle(e).opacity))`,
    );
    const opArr = JSON.parse(opacities) as string[];
    const allVisible = opArr.every((o) => o === "1");
    note(route.name, "reduced-motion reveals content", allVisible, `${opArr.filter((o) => o !== "1").length} hidden`);
    await cdp.send("Emulation.setEmulatedMedia", { features: [] }, sessionId);

    // axe.
    await goto(cdp, sessionId, BASE + route.path);
    await sleep(400);
    await evaluate(cdp, sessionId, axeSource);
    const axeJson = await evalString(
      cdp, sessionId,
      `axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})
        .then(r=>JSON.stringify(r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length}))))`,
      true,
    );
    const violations = JSON.parse(axeJson) as { id: string; impact: string; nodes: number }[];
    const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    note(
      route.name, "no serious/critical a11y violations", serious.length === 0,
      serious.map((v) => `${v.id}(${v.nodes})`).join(", "),
    );
    if (violations.length) {
      console.log("    all axe violations:", violations.map((v) => `${v.id}:${v.impact}`).join(", "));
    }

    // Screenshots at each width.
    for (const w of widths) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: w, height: heights[w], deviceScaleFactor: 1, mobile: false,
      }, sessionId);
      await goto(cdp, sessionId, BASE + route.path);
      await sleep(2200);
      const { cssContentSize } = (await cdp.send("Page.getLayoutMetrics", {}, sessionId)) as {
        cssContentSize: { height: number };
      };
      const shot = (await cdp.send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width: w, height: Math.ceil(cssContentSize.height), scale: 1 },
      }, sessionId)) as { data: string };
      fs.writeFileSync(`${screensDir}/${route.name}-${w}.png`, Buffer.from(shot.data, "base64"));
    }
    console.log(`  · screenshots: ${widths.map((w) => `${w}`).join(", ")}`);

    await cdp.send("Target.closeTarget", { targetId });
  }

  cdp.close();
  stop();

  console.log(`\n${failures.length === 0 ? "ALL CHECKS PASSED" : `${failures.length} CHECK(S) FAILED`}`);
  process.exit(failures.length === 0 ? 0 : 1);
}

main().catch((e) => {
  console.error("verify harness error:", e);
  process.exit(2);
});
