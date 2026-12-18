import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildBlogSchema, buildPackageSchema, buildStructuredData } from "../src/seo/schemaBuilder.js";
import { resolveContentSchema, validateJsonLd } from "../src/seo/schemaSettings.js";

const seoConfig = JSON.parse(await readFile(new URL("../src/seo/seoConfig.json", import.meta.url), "utf8"));

for (const route of Object.keys(seoConfig.routes)) {
  const schema = buildStructuredData(route, seoConfig);
  assert.ok(schema, `Expected static schema for ${route}`);
  assert.equal(schema["@context"], "https://schema.org");
  assert.ok(Array.isArray(schema["@graph"]));
}

const destinationSchema = buildStructuredData("/destinations/jammu-kashmir", seoConfig);
const jammuDestination = destinationSchema["@graph"].find((node) => node["@type"] === "TouristDestination");
assert.equal(jammuDestination?.name, "Jammu & Kashmir");
assert.equal(jammuDestination?.containedInPlace?.name, "Jammu and Kashmir");

const comingSoonSchema = buildStructuredData("/tour-packages/jammu-kashmir", seoConfig);
const comingSoonTrip = comingSoonSchema["@graph"].find((node) => node["@type"] === "TouristTrip");
assert.equal(comingSoonTrip?.name, "Jammu & Kashmir Escape");
assert.equal(comingSoonTrip?.offers, undefined, "Coming-soon package must not publish a price offer");

const blog = buildBlogSchema({
  title: "Test travel article",
  slug: "test-travel-article",
  excerpt: "A test description",
  author_name: "Nestroam Holidays Pvt Ltd",
  featured_image: "/uploads/blogs/test.webp",
  tags: ["Manali", "Travel"],
}, `${seoConfig.site.url}/blogs/test-travel-article`, {
  site: seoConfig.site,
  apiBase: "https://api.nestroamholidays.com",
});
assert.ok(blog["@graph"].some((node) => node["@type"] === "BlogPosting"));
assert.ok(validateJsonLd(JSON.stringify(blog)).valid);

const packageSchema = buildPackageSchema({
  title: "Himachal Explorer",
  slug: "himachal-explorer",
  destination: "Manali, Solang Valley; Kasol",
  short_description: "A sample tour package",
  cover_image: "/uploads/packages/test.webp",
  price: "12000",
}, `${seoConfig.site.url}/tour-packages/himachal-explorer`, {
  site: seoConfig.site,
  apiBase: "https://api.nestroamholidays.com",
});
const trip = packageSchema["@graph"].find((node) => node["@type"] === "TouristTrip");
assert.ok(trip);
assert.equal(trip.itinerary["@type"], "ItemList");
assert.equal(trip.itinerary.itemListElement.length, 3);
assert.equal(trip.offers.priceCurrency, "INR");
assert.equal(resolveContentSchema({ schema_enabled: 0 }, packageSchema), null);
assert.deepEqual(resolveContentSchema({ schema_mode: "custom", schema_custom_json: blog }, null), blog);

console.log(`Schema smoke tests passed for ${Object.keys(seoConfig.routes).length} static routes, blogs and packages.`);
