import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildPublicSitemap } from "../lib/public-sitemap.ts";

const staticUrls = [
  "https://www.encontreum.online",
  "https://www.encontreum.online/como-funciona",
  "https://www.encontreum.online/para-profissionais",
];
const empty = buildPublicSitemap([]);
assert.deepEqual(empty.map(({ url }) => url), staticUrls);
assert.deepEqual(buildPublicSitemap(null), empty);
assert.deepEqual(buildPublicSitemap(undefined), empty);

const fixtures = [
  { slug: "fixture-publica", updated_at: "2026-10-01T00:00:00Z" },
  { slug: "fixture-sem-data", updated_at: null },
];
const first = buildPublicSitemap(fixtures);
assert.deepEqual(first.map(({ url }) => url), [
  ...staticUrls,
  "https://www.encontreum.online/fixture-publica",
  "https://www.encontreum.online/fixture-sem-data",
]);
for (const entry of first) assert.equal("lastModified" in entry, false);
assert.deepEqual(buildPublicSitemap(fixtures.map((fixture) => ({
  ...fixture, updated_at: "2026-11-01T00:00:00Z",
}))), first);

const route = readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");
assert.match(route, /\.from\("listings"\)\s*\.select\("slug"\)\s*\.eq\("status", "active"\)/);
assert.match(route, /return buildPublicSitemap\(listings\)/);
assert.doesNotMatch(route, /lastModified|new Date\(/);
console.log("PASS R23 — sitemap: canonical URLs, active-only query, fallback and no artificial lastmod");
