import { createClient } from "@/lib/supabase/server";
import { buildPublicSitemap } from "@/lib/public-sitemap";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient();

  const { data: listings } = await supabase
    .from("listings")
    .select("slug")
    .eq("status", "active");

  return buildPublicSitemap(listings);
}
