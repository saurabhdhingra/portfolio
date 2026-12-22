# 🚀 Deploying the portfolio to Vercel + a custom domain

This is a static Next.js 16 (App Router) site, so hosting is simple. The build runs on
Vercel's Node infrastructure (locally it builds under Node too; it does **not** build under
Bun — see CLAUDE.md).

---

## 1. Deploy to Vercel

1. Push the site to GitHub (the full site lives on the default branch — see "Branch note" below).
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the `portfolio` repo.
3. Vercel auto-detects **Next.js**. Defaults are correct:
   - Build command: `next build`
   - Output: `.next`
   - Install command: Vercel will use `npm`/`bun` automatically (a `bun.lock` is present).
4. Click **Deploy**. You'll get a `https://<project>.vercel.app` URL.

No environment variables are required — the site has no secrets or backend.

### Branch note
Vercel deploys the **Production branch** (default `main`). Make sure the finished site is on
`main` (it is, as of this change). If you keep developing on a feature branch, either merge to
`main` before deploying, or set the Production branch under
**Settings → Git → Production Branch**.

---

## 2. Connect your custom domain (bought on Namecheap)

### 2a. Add the domain in Vercel
1. In your Vercel project → **Settings → Domains**.
2. Enter your domain (e.g. `yourname.com`) and click **Add**.
3. Vercel will show you the exact DNS records to create. Use those values — the ones below are
   the standard Vercel values, but **always trust what Vercel displays** (they can change).

### 2b. Point Namecheap at Vercel — two options

**Option A — keep Namecheap DNS, add records (simplest):**

In Namecheap → **Domain List → Manage → Advanced DNS → Host Records**, add:

| Type  | Host | Value                     | TTL       |
|-------|------|---------------------------|-----------|
| A     | `@`  | `76.76.21.21`             | Automatic |
| CNAME | `www`| `cname.vercel-dns.com.`   | Automatic |

- `A @ 76.76.21.21` points the apex (`yourname.com`) to Vercel.
- `CNAME www → cname.vercel-dns.com` points `www.yourname.com` to Vercel.
- Delete any pre-existing conflicting records (Namecheap's default "parking page" URL redirect /
  CNAME on `@`/`www`), or verification will fail.

**Option B — let Vercel run your DNS (cleaner, recommended if you don't use email on the domain):**

In Namecheap → **Domain → Nameservers → Custom DNS**, set:
```
ns1.vercel-dns.com
ns2.vercel-dns.com
```
Then Vercel manages all records for you. (Nameserver changes can take a few hours to propagate.)

### 2c. Finish
- Back in Vercel → Domains, it will verify and issue an **SSL certificate automatically** (free,
  via Let's Encrypt). Give DNS a few minutes to an hour to propagate.
- Set which is primary: most people redirect `www → apex` (or vice-versa). Vercel does this with
  one click on the Domains page.

---

## 3. Future deploys

Every push to `main` triggers a production deploy. Every push to another branch / PR gets its own
**preview URL** automatically — great for reviewing content changes before they go live.

See **[CONTENT.md](CONTENT.md)** for how to edit the copy and add images/resumes.
