import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { publicListingJsonLd, serializeJsonLd } from "../lib/json-ld.ts";

const listing = {
  title: "Fixture de teste — não é cadastro",
  slug: "fixture-teste",
  description: "Texto com </script><script>fixture</script> & acentos",
  phone_whatsapp: "+55 (41) 00000-0000",
  address_full: "Endereço público de teste",
  address: "Campo legado não exibido",
  city: "Cidade de teste",
  state: "PR",
  postal_code: "00000-000",
  cover_image_url: "https://example.invalid/cover.png",
  logo_url: "/logo.png",
  email: "privado@example.invalid",
};
const json = publicListingJsonLd(listing);
const encoded = serializeJsonLd(json);
assert.equal(encoded.includes("<"), false);
const parsed = JSON.parse(encoded);
assert.deepEqual(parsed, json);
assert.equal(parsed["@context"], "https://schema.org");
assert.equal(parsed["@type"], "LocalBusiness");
assert.equal(parsed.name, listing.title);
assert.equal(parsed.description, listing.description);
assert.equal(parsed.url, "https://www.encontreum.online/fixture-teste");
assert.equal(parsed.telephone, "+5541000000000");
assert.equal(parsed.address.streetAddress, listing.address_full);
assert.equal(parsed.address.addressCountry, "BR");
assert.equal(parsed.image, listing.cover_image_url);
assert.equal(parsed.logo, "https://www.encontreum.online/logo.png");
assert.equal("email" in parsed, false);
assert.equal("aggregateRating" in parsed, false);
assert.equal(encoded.includes(listing.address), false);

const minimal = JSON.parse(serializeJsonLd(publicListingJsonLd({
  title: "Teste sem campos opcionais", slug: "fixture-minimal",
  address: listing.address, phone_whatsapp: "invalido",
})));
for (const key of ["address", "telephone", "description", "image", "logo"]) {
  assert.equal(key in minimal, false, key);
}
assert.equal(publicListingJsonLd({ ...listing, phone_whatsapp: "(55) 0000-0000" }).telephone, "+555500000000");
assert.equal(publicListingJsonLd({ ...listing, phone_whatsapp: "(41) 00000-0000" }).telephone, "+5541000000000");
assert.equal(publicListingJsonLd({ ...listing, phone_whatsapp: "+1 234 567 8901", phone_primary: "(41) 0000-0000" }).telephone, "+554100000000");
assert.equal(publicListingJsonLd({ ...listing, cover_image_url: "javascript:invalid", logo_url: "http://example.invalid/logo" }).image, undefined);

const route = readFileSync(new URL("../app/[slug]/page.tsx", import.meta.url), "utf8");
assert.equal((route.match(/type="application\/ld\+json"/g) || []).length, 1);
assert.ok(route.includes('const jsonLd = publicListingJsonLd(listing);'));
assert.ok(route.includes('dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}'));
assert.ok(route.indexOf("if (error || !listing)") < route.indexOf("const jsonLd = publicListingJsonLd(listing)"));
assert.ok(route.includes('.eq("status", "active")'));
console.log("PASS R22 — JSON-LD LocalBusiness: canonical, public fields, script escaping, telephone, images and active-only route");
