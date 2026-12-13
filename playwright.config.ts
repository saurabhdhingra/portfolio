import { defineConfig } from "@playwright/test";
import path from "node:path";

// Canonical suite. Runs under Node (CI / once Node is installed). It does NOT
// run under Bun: Playwright's browser launch crashes there (fd-passing on the
// debugging pipe). For local verification under Bun use `bun run scripts/verify.ts`,
// which drives the same browser over raw CDP. See CLAUDE.md.
//
// executablePath points at the browser downloaded with curl (Bun can't fetch
// Playwright's CDN); drop it to use a normally-installed Playwright browser.
const localBrowser = path.join(
  process.cwd(),
  ".browsers/chrome-headless-shell-mac-arm64/chrome-headless-shell",
);

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3000",
    launchOptions: { executablePath: localBrowser },
  },
  webServer: {
    command: "bun run dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
