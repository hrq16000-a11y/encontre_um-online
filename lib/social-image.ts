import type { Metadata } from "next";

/** Public brand fallback; never point to a temporary preview deploy. */
export const DEFAULT_SOCIAL_IMAGE = {
  url: "https://www.encontreum.online/social-preview.png",
  width: 1200,
  height: 630,
  alt: "Encontre Um — serviços, profissionais e negócios na sua região",
};

/** Non-indexable error metadata; never inherit the Home canonical or social cards. */
export const unavailableListingMetadata: Metadata = {
  title: { absolute: "Empresa não encontrada | Encontre Um" },
  description: "Esta empresa ainda não está cadastrada no Encontre Um, ou o link pode estar incorreto.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};

/** Reuse the listing's existing public cover when it is a valid HTTPS URL. */
export function listingSocialImage(cover: unknown, title: string) {
  if (typeof cover !== "string" || !cover.trim()) return DEFAULT_SOCIAL_IMAGE;
  try {
    const url = new URL(cover);
    if (url.protocol === "https:" && !url.username && !url.password) {
      return { url: url.href, alt: title };
    }
  } catch {
    // A missing or malformed public cover uses the branded fallback.
  }
  return DEFAULT_SOCIAL_IMAGE;
}

/** Contextual metadata for stable public pages; never use user input or private data. */
export function publicPageSocialMetadata(
  path: "/como-funciona" | "/para-profissionais",
  title: string,
  description: string,
): Metadata {
  const canonical = new URL(path, DEFAULT_SOCIAL_IMAGE.url).href;
  const socialTitle = `${title} | Encontre Um`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      type: "website",
      locale: "pt_BR",
      url: canonical,
      siteName: "Encontre Um",
      images: [DEFAULT_SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: DEFAULT_SOCIAL_IMAGE.url, alt: DEFAULT_SOCIAL_IMAGE.alt }],
    },
  };
}
