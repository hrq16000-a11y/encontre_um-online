import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEFAULT_SOCIAL_IMAGE, publicPageSocialMetadata } from "../lib/social-image.ts";

const image = readFileSync(new URL("../public/social-preview.png", import.meta.url));
assert.equal(image.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
assert.equal(image.readUInt32BE(16), DEFAULT_SOCIAL_IMAGE.width);
assert.equal(image.readUInt32BE(20), DEFAULT_SOCIAL_IMAGE.height);
assert.equal(DEFAULT_SOCIAL_IMAGE.url, "https://www.encontreum.online/social-preview.png");

for (const [path, title] of [
  ["/como-funciona", "Como funciona"],
  ["/para-profissionais", "Para profissionais e negócios"],
]) {
  const source = readFileSync(new URL("../app" + path + "/page.tsx", import.meta.url), "utf8");
  const match = source.match(/export const metadata = publicPageSocialMetadata\(\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)",\s*\);/u);
  assert.ok(match, `Metadata contextual ausente: ${path}`);
  assert.equal(match[1], path);
  assert.equal(match[2], title);
  const metadata = publicPageSocialMetadata(match[1], match[2], match[3]);
  assert.equal(metadata.alternates.canonical, path);
  assert.equal(metadata.openGraph.url, "https://www.encontreum.online" + path);
  assert.equal(metadata.openGraph.title, title + " | Encontre Um");
  assert.equal(metadata.openGraph.description, metadata.description);
  assert.equal(metadata.openGraph.images[0].url, DEFAULT_SOCIAL_IMAGE.url);
  assert.equal(metadata.twitter.title, metadata.openGraph.title);
  assert.equal(metadata.twitter.description, metadata.description);
  assert.equal(metadata.twitter.card, "summary_large_image");
  assert.equal(metadata.twitter.images[0].url, DEFAULT_SOCIAL_IMAGE.url);
  console.log("PASS " + path + " — canonical, OG, Twitter, imagem própria");
}

// R23.2: the not-found convention resolves its own metadata, not the page's
// generateMetadata alone. Both paths must use the same explicit reset.
const { unavailableListingMetadata } = await import("../lib/social-image.ts");
assert.deepEqual(unavailableListingMetadata.title, {
  absolute: "Empresa não encontrada | Encontre Um",
});
assert.match(unavailableListingMetadata.description, /link pode estar incorreto/u);
assert.deepEqual(unavailableListingMetadata.robots, { index: false, follow: true });
assert.equal(unavailableListingMetadata.alternates.canonical, null);
assert.equal(unavailableListingMetadata.openGraph, null);
assert.equal(unavailableListingMetadata.twitter, null);
const notFoundSource = readFileSync(new URL("../app/[slug]/not-found.tsx", import.meta.url), "utf8");
assert.match(notFoundSource, /export const metadata = \{ \.\.\.unavailableListingMetadata, robots: null \};/);
const listingPage = readFileSync(new URL("../app/[slug]/page.tsx", import.meta.url), "utf8");
assert.match(listingPage, /if \(!listing\) \{\s*return unavailableListingMetadata;/);
assert.match(listingPage, /if \(error \|\| !listing\) \{\s*notFound\(\);/);
assert.match(listingPage, /alternates:\s*\{\s*canonical,\s*\}/);
console.log("PASS R23.2 — metadata do 404 sem canonical/OG/Twitter herdados");
