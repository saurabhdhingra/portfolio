import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Public routes only. /model is intentionally omitted (unlinked, noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/engineering`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
