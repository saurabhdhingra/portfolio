/**
 * Canonical site origin. NEXT_PUBLIC_SITE_URL in prod/preview; falls back to
 * the Vercel-provided URL, then localhost for dev.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
