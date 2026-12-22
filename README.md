# Portfolio — Saurabh Dhingra

A personal portfolio site with two public faces — **mobile** (`/`) and **engineering**
(`/engineering`) — plus an unlinked, `noindex` `/model` route. Built with **Next.js 16 (App
Router)**, React 19, and TypeScript. Editorial, content-driven, and fully static.

![Mobile route](docs/screenshots/mobile-1440.png)

## Highlights

- **Content-driven** — every fact lives in `src/content/*.ts`; components hold no copy.
- **Three themed routes** — a token palette is applied per route via `src/styles/themes.module.css`.
- **Accessible & fast** — static generation, scroll-reveal with a no-JS fallback, axe-clean
  (no serious/critical violations), responsive from 360→1440.
- **Verified** — `bun run verify` drives a headless browser over raw CDP for smoke + screenshot +
  accessibility checks.

## Quickstart

```bash
bun install
bun run dev            # http://localhost:3000
bunx tsc --noEmit      # type-check
bun run verify         # screenshots + a11y (test-results/screens/)
```

> Toolchain is **Bun 1.3.9**. `next build` does **not** run under Bun (a Bun↔Next 16 runtime
> incompatibility) — the production build runs on Vercel's Node infra, or locally with Node
> (`npm run build`). See [CLAUDE.md](CLAUDE.md) for the full toolchain notes.

## 📚 Docs

- **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** — deploy to Vercel and connect your Namecheap domain.
- **[docs/CONTENT.md](docs/CONTENT.md)** — how to edit copy and add images / résumé PDFs.

## Routes

| Route | Purpose |
|---|---|
| `/` | Mobile developer portfolio (default) |
| `/engineering` | Backend / engineering portfolio |
| `/model` | Separate unlinked route (`noindex`) |

## Project layout

```
src/
├── app/                 # routes: /, /engineering, /model + sitemap/robots/OG images
├── components/
│   ├── shared/          # header, footer, Reveal, MediaSlot, Section, lists, ...
│   ├── mobile/          # the / route
│   ├── engineering/     # the /engineering route
│   └── model/           # the /model route
├── content/             # ← all copy & data (edit these)
├── lib/site.ts          # site-wide constants
└── styles/themes.module.css
public/
├── images/              # project / editorial images (see CONTENT.md)
└── resume/              # résumé PDFs
```
