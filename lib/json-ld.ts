const BASE_URL = "https://www.encontreum.online";

type PublicListing = {
  title: string;
  slug: string;
  description?: string | null;
  phone_whatsapp?: string | null;
  phone_primary?: string | null;
  address_full?: string | null;
  city?: string | null;
  state?: string | null;
  postal_code?: string | null;
  logo_url?: string | null;
  cover_image_url?: string | null;
};

function publicImage(value?: string | null) {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value, BASE_URL);
    if (url.protocol === "https:" && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    // Omit malformed image URLs; do not invent an image for the business.
  }
  return undefined;
}

function brazilPhone(value?: string | null) {
  if (!value?.trim() || !/^\+?[\d().\s-]+$/.test(value.trim())) return undefined;
  const digits = value.replace(/\D/g, "");
  if (/^55[1-9]\d{9,10}$/.test(digits)) return "+" + digits;
  if (!value.trim().startsWith("+") && /^[1-9]\d{9,10}$/.test(digits)) {
    return "+55" + digits;
  }
  return undefined;
}

/** Called only for an active listing; mirror the existing public profile. */
export function publicListingJsonLd(listing: PublicListing) {
  const logo = publicImage(listing.logo_url);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: listing.title,
    description: listing.description || undefined,
    image: publicImage(listing.cover_image_url) || logo,
    logo,
    telephone: brazilPhone(listing.phone_whatsapp) || brazilPhone(listing.phone_primary),
    // The profile renders address_full, not the legacy/internal address field.
    address: listing.address_full?.trim()
      ? {
          "@type": "PostalAddress",
          streetAddress: listing.address_full,
          addressLocality: listing.city || undefined,
          addressRegion: listing.state || undefined,
          postalCode: listing.postal_code || undefined,
          addressCountry: "BR",
        }
      : undefined,
    url: BASE_URL + "/" + listing.slug,
  };
}

/** HTML script-data context: escaping "<" preserves JSON and prevents tag termination. */
export function serializeJsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/** A real root → public page hierarchy. Never invent category/city routes. */
export function publicBreadcrumbJsonLd(name: string, canonical: string) {
  if (!name.trim()) return null;
  try {
    const url = new URL(canonical);
    if (
      url.origin !== BASE_URL ||
      url.username || url.password || url.search || url.hash ||
      url.href !== canonical ||
      !/^\/[a-z0-9-]+$/.test(url.pathname)
    ) return null;

    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: BASE_URL + "/" },
        { "@type": "ListItem", position: 2, name, item: url.href },
      ],
    };
  } catch {
    return null;
  }
}
