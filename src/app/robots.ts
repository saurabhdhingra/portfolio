import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Allow all. Do NOT disallow /model — a disallowed page can't be crawled, so
// its noindex tag would never be seen (plan §7).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
