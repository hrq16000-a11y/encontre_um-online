import { createClient } from "@/lib/supabase/server";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BusinessDetailPage } from "@/components/business-detail-page";
import { PublicBreadcrumb } from "@/components/public-breadcrumb";
import { listingSocialImage, unavailableListingMetadata } from "@/lib/social-image";
import { publicListingJsonLd, serializeJsonLd } from "@/lib/json-ld";

// Reserved slugs that should not be treated as business pages
const RESERVED_SLUGS = [
  "buscar",
  "cadastrar",
  "painel",
  "admin",
  "auth",
  "api",
  "setup",
  "categoria",
  "negocio",
];

interface BusinessPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BusinessPageProps): Promise<Metadata> {
  const { slug } = await params;

  // Skip reserved routes
  if (RESERVED_SLUGS.includes(slug)) {
    return unavailableListingMetadata;
  }

  const supabase = await createClient();

  const { data: listing } = await supabase
    .from("listings")
    .select(`*, category:categories(name)`)
    .eq("slug", slug)
    .eq("status", "active")
    .single();

  if (!listing) {
    return unavailableListingMetadata;
  }

  const title = listing.seo_title || `${listing.title} | Encontre Um`;
  const description =
    listing.seo_description ||
    listing.description ||
    `${listing.title} em ${listing.city}, ${listing.state}. Contato direto via WhatsApp.`;

  const socialImage = listingSocialImage(listing.cover_image_url, listing.title);
  const canonical = `https://www.encontreum.online/${slug}`;

  return {
    title,
    description,
    openGraph: {
      title: listing.title,
      description,
      type: "website",
      locale: "pt_BR",
      url: canonical,
      siteName: "Encontre Um",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: listing.title,
      description,
      images: [{ url: socialImage.url, alt: socialImage.alt }],
    },
    alternates: {
      canonical,
    },
  };
}

export default async function BusinessPage({ params }: BusinessPageProps) {
  const { slug } = await params;

  // Skip reserved routes - let Next.js handle them
  if (RESERVED_SLUGS.includes(slug)) {
    notFound();
  }

  const supabase = await createClient();

  // Get listing with category
  const { data: listing, error } = await supabase
    .from("listings")
    .select(`*, category:categories(id, name, slug, icon)`)
    .eq("slug", slug)
    .eq("status", "active")
    .single();

  if (error || !listing) {
    notFound();
  }

  // Get reviews
  const { data: reviews } = await supabase
    .from("reviews")
    .select("id, rating, comment, author_name, created_at")
    .eq("listing_id", listing.id)
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .limit(10);


  // Log analytics event
  await supabase.from("analytics_events").insert({
    listing_id: listing.id,
    event_type: "view",
  });

  const jsonLd = publicListingJsonLd(listing);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <BusinessDetailPage listing={listing} reviews={reviews || []} breadcrumbs={<PublicBreadcrumb name={listing.title} canonical={jsonLd.url} />} />
    </>
  );
}
