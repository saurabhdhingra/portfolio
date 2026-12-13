# CLAUDE.md — portfolio

Personal portfolio for Saurabh Dhingra. Next.js App Router, deployed on Vercel.
Built from the plan in the original brief ("Portfolio v3").

## Toolchain (as installed)

- **Package manager / runtime: Bun 1.3.9** (no Node on this machine).
- Next.js **16.5.1**, React **19.3.1**, TypeScript **5.9.3**, ESLint **10.17.0**,
  eslint-config-next **16.5.1**.

## Commands

```bash
bun install            # install deps
bun run dev            # dev server at http://localhost:3000  (works under Bun)
bunx tsc --noEmit      # type-check
bun run lint           # eslint
bun run verify         # Bun-native smoke + screenshot + axe over raw CDP (USE THIS locally)
bun run test           # Playwright suite — Node/CI only (see below)
```

### ⚠️ Playwright can't run under Bun — use `bun run verify`

`bunx playwright test` does NOT work under Bun: the browser launch crashes
(Bun mis-passes the debugging-pipe file descriptors) and `connectOverCDP`
hangs (WebSocket client). `tests/smoke.spec.ts` is the canonical suite and
runs under Node / CI.

For local verification under Bun, `bun run verify` (`scripts/verify.ts`)
drives the same `chrome-headless-shell` over **raw CDP** with Bun's native
WebSocket and performs the identical checks: HTTP 200, single `<h1>`, anchor
targets exist, no `/model` link on public routes, `/model` noindex,
reduced-motion reveal, and axe (no serious/critical). It writes full-page
screenshots to `test-results/screens/{route}-{360,768,1440}.png`.

The browser binary lives in `.browsers/` (downloaded with curl because Bun
can't fetch Playwright's CDN). It must be launched from its own directory
with `--in-process-gpu` or it fails to load `icudtl.dat`.

### ⚠️ Local production build is blocked under Bun

`bun run build` (`next build`) FAILS locally. Next 16's build is Turbopack-only
and its page-data workers run under Bun's runtime, which cannot load Next's
prebuilt CommonJS server runtime:

> Failed to load external module .../app-page-turbo.runtime.prod.js:
> Expected CommonJS module to have a function wrapper … this is a bug in Bun

This is a Bun↔Next 16 incompatibility, not a bug in our code — it fails on an
untouched scaffold. The real production build runs on **Vercel's Node
infrastructure** at deploy, so production correctness is verified there.
To build locally, install Node (`brew install node`) and run `npm run build`.

## Architecture (5–10 lines)

- Three static routes: `/` (Mobile), `/engineering`, `/model` (unlinked, noindex).
- **Content lives in `src/content/*.ts`** — every fact on the page comes from
  there. Components hold no copy except structural labels.
- Components: `src/components/shared` (header, footer, Reveal, MediaSlot, Tag,
  Section, lists, ContactBlock) + per-route folders `mobile/`, `engineering/`,
  `model/`.
- Theming: `src/styles/themes.module.css` sets a token palette per route on the
  page wrapper; `globals.css` holds reset, reveal, keyframes, reduced-motion.
- Scroll reveal: `Reveal.tsx` (IntersectionObserver + 2s fallback). Content is
  hidden only when `<html class="js">` is set pre-paint, so no-JS shows all.

## Traps

- Do NOT copy the v3 design's runtime (`support.js`, `image-slot.js`, `<x-dc>`,
  `sc-for`, `style-hover`). Those are Claude Design internals — rebuilt in React.
- The v3 file has a duplicate `id="resume"` anchor linking to itself — replaced
  with real PDF links in `public/resume/`.
- The bundled "Modernist" design-system (Archivo, red accent) is NOT used by v3.
  Don't import it. Fonts/palette come only from the v3 spec.
- Keep all copy in `content/`. Components hold no strings except structural labels.
- No content invented beyond the plan. Anything missing is a visible placeholder
  plus a TODO in the final report.
- `/model` must stay unlinked (no header/footer/sitemap link) and `noindex`.
  Do NOT add `Disallow: /model` to robots.txt (that would hide the noindex tag).
```
