# ✏️ Editing content & adding assets

**Every fact on the site comes from `src/content/*.ts`.** Components hold no copy (only
structural labels), so you almost never touch a component to change what the site *says* —
you edit a content file, save, and the page updates.

---

## Where each thing lives

| File | Drives |
|---|---|
| `src/content/profile.ts` | Your name, email, location, social links, resume paths, and the hero eyebrow + lede for the `/` (mobile) and `/engineering` pages |
| `src/content/projects.ts` | Project cards — `mobileProjects` (shown on `/`) and the engineering project list |
| `src/content/experience.ts` | The work-experience timeline (separate copy per route via `mobileCopy` / `engineeringCopy`) |
| `src/content/education.ts` | Education + test scores |
| `src/content/stack.ts` | The skills/stack tags |
| `src/content/facts.ts` | The big stat strip (e.g. "57% fewer panic cancellations") |
| `src/content/domains.ts` | The engineering-page domain rows |
| `src/content/clips.ts` | Mobile app clips/screenshots grid |
| `src/content/model.ts` | The `/model` route (tagline, stats, folio, digitals) |
| `src/content/types.ts` | The TypeScript shapes for all of the above — your guardrail |

Because everything is typed, your editor will flag a typo or a missing field immediately.

### Example — edit the hero line
```ts
// src/content/profile.ts
mobile: {
  eyebrow: "Mobile application developer",
  lede: "I'm Saurabh, a mobile developer at …",   // ← change this sentence
},
```

### Example — add a project
```ts
// src/content/projects.ts
mobileProjects.push({
  id: "my-new-app",
  title: "My New App",
  subtitle: "Side project",
  copy: "One or two sentences about what it does and the impact.",
  tags: ["Swift", "SwiftUI"],
  image: "/images/my-new-app.png",   // optional — see assets below
  imageLabel: "My New App",          // shown if no image yet
  links: [{ label: "App Store", href: "https://…" }],
  featured: true,
});
```

---

## Adding assets (images & resumes)

All static files live under **`public/`** and are served from the site root. A file at
`public/images/foo.png` is referenced as `/images/foo.png`.

### Images
1. Drop the file into `public/images/` (e.g. `public/images/live-order-tracking.png`).
2. Reference it from the relevant content item's `image` field:
   ```ts
   image: "/images/live-order-tracking.png"
   ```
3. That's it. The `MediaSlot` component renders the image; **if `image` is absent it shows a dark
   placeholder** with the `imageLabel` text (that's why the cards currently read
   "App screenshot 1", etc.).

Guidance:
- Project cards use a `16 / 10` aspect ratio by default — export images around **1200×750**.
- Images are optimized automatically by `next/image`; prefer PNG/JPG/WebP.
- The `/model` route's `folio` and `digitals` items also take a `src` under `/public`.

### Résumé PDFs
`profile.ts` links to two PDFs that must exist:
```
public/resume/saurabh-dhingra-mobile.pdf
public/resume/saurabh-dhingra-engineering.pdf
```
Drop your PDFs there with exactly those names (or change the names in `profile.ts → resumes`).
The "Résumé" / "Download résumé — PDF" buttons point at these.

---

## Preview your changes

```bash
bun run dev            # http://localhost:3000 (works under Bun)
bunx tsc --noEmit      # type-check your edits
bun run verify         # screenshots + accessibility checks (writes to test-results/screens/)
```

Then commit and push — Vercel builds a **preview URL** for the branch, and merging to `main`
ships it to production.

> Note on `/model`: it is intentionally **unlinked and `noindex`** (no header/footer/sitemap
> entry). Keep it that way — and don't add `Disallow: /model` to robots, which would hide the
> noindex tag and could get it indexed.
