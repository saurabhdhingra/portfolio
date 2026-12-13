import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  { path: "/", name: "mobile", public: true },
  { path: "/engineering", name: "engineering", public: true },
  { path: "/model", name: "model", public: false },
];

const widths = [
  { w: 360, h: 800 },
  { w: 768, h: 1024 },
  { w: 1440, h: 900 },
];

async function anchorHrefs(page: Page): Promise<string[]> {
  return page
    .locator('a[href^="#"]')
    .evaluateAll((els) => els.map((e) => e.getAttribute("href") ?? ""));
}

for (const route of routes) {
  test.describe(route.name, () => {
    test("returns 200 with exactly one h1", async ({ page }) => {
      const res = await page.goto(route.path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
    });

    test("every in-page anchor target exists", async ({ page }) => {
      await page.goto(route.path);
      const hrefs = await anchorHrefs(page);
      expect(hrefs.length).toBeGreaterThan(0);
      for (const href of hrefs) {
        if (!href || href === "#") continue;
        const id = href.slice(1);
        await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
      }
    });

    test("reveal content is visible under reduced motion", async ({ browser }) => {
      const context = await browser.newContext({ reducedMotion: "reduce" });
      const page = await context.newPage();
      await page.goto(route.path);
      const opacities = await page
        .locator("[data-reveal]")
        .evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
      for (const opacity of opacities) {
        expect(opacity).toBe("1");
      }
      await context.close();
    });

    test("has no serious/critical accessibility violations", async ({ page }) => {
      await page.goto(route.path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const serious = results.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical",
      );
      // Surface details on failure.
      expect(
        serious,
        serious.map((v) => `${v.id}: ${v.nodes.length} node(s)`).join("\n"),
      ).toEqual([]);
    });

    for (const { w, h } of widths) {
      test(`screenshot ${w}x${h}`, async ({ page }) => {
        await page.setViewportSize({ width: w, height: h });
        await page.goto(route.path);
        await page.waitForTimeout(2200); // let reveal + fallback settle
        await page.screenshot({
          path: `test-results/screens/${route.name}-${w}.png`,
          fullPage: true,
        });
      });
    }

    if (route.public) {
      test("does not link to /model", async ({ page }) => {
        await page.goto(route.path);
        await expect(page.locator('a[href*="/model"]')).toHaveCount(0);
      });
    } else {
      test("is noindex", async ({ page }) => {
        await page.goto(route.path);
        const content = await page
          .locator('meta[name="robots"]')
          .getAttribute("content");
        expect(content).toContain("noindex");
      });
    }
  });
}
