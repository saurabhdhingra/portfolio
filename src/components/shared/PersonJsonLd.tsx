import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

/** schema.org Person JSON-LD for the public routes (plan §7). */
export default function PersonJsonLd({
  jobTitle,
  path,
}: {
  jobTitle: string;
  path: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle,
    url: new URL(path, siteUrl).toString(),
    sameAs: [profile.links.github, profile.links.linkedin],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
