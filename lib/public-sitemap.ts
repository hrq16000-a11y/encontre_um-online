import type { MetadataRoute } from "next";

const BASE_URL = "https://www.encontreum.online";

// lastmod is optional. Neither request time nor listings.updated_at (also
// changed by analytics counters) establishes when public content changed.
export function buildPublicSitemap(
  listings: readonly { slug: string }[] | null | undefined,
): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/como-funciona`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/para-profissionais`, changeFrequency: "monthly", priority: 0.8 },
    ...(listings ?? []).map((listing) => ({
      url: `${BASE_URL}/${listing.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
