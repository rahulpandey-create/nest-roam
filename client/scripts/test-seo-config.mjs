import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import seoConfig from "../src/seo/seoConfig.json" with { type: "json" };

const expectedRoutes = [
  "/", "/destinations", "/destinations/manali", "/destinations/shimla",
  "/destinations/kasol", "/destinations/spiti", "/destinations/dharamshala",
  "/destinations/mcleod-ganj", "/destinations/jammu-kashmir", "/tour-packages", "/tour-packages/manali",
  "/tour-packages/shimla", "/tour-packages/kasol", "/tour-packages/spiti",
  "/tour-packages/jammu-kashmir",
  "/destinations/rajasthan", "/destinations/uttarakhand", "/destinations/leh-ladakh",
  "/destinations/sikkim", "/destinations/kerala", "/destinations/goa",
  "/tour-packages/rajasthan", "/tour-packages/uttarakhand", "/tour-packages/leh-ladakh",
  "/tour-packages/sikkim", "/tour-packages/kerala", "/tour-packages/goa",
  "/adventure", "/about", "/contact", "/blogs",
];

assert.deepEqual(Object.keys(seoConfig.routes).sort(), [...expectedRoutes].sort());
for (const [route, page] of Object.entries(seoConfig.routes)) {
  assert.ok(page.title?.trim(), `Missing title: ${route}`);
  assert.ok(page.description?.trim(), `Missing description: ${route}`);
  assert.ok(page.focusKeyword?.trim(), `Missing focus keyword: ${route}`);
  assert.ok(page.h1?.trim(), `Missing SEO H1: ${route}`);
  assert.ok(
    page.h1.toLowerCase().includes(page.focusKeyword.toLowerCase()),
    `SEO H1 should include the focus keyword: ${route}`,
  );
}
assert.equal(seoConfig.routes["/blogs"].title, "Himachal Travel Blog: Tips & Guides | Nestroam Holidays Pvt Ltd");
assert.equal(seoConfig.routes["/blogs"].focusKeyword, "Himachal travel blog");

const rewriteRules = await readFile(new URL("../public/.htaccess", import.meta.url), "utf8");
for (const route of ["dharamshala", "mcleod-ganj", "jammu-kashmir", "rajasthan", "uttarakhand", "leh-ladakh", "sikkim", "kerala", "goa", "blogs"]) {
  assert.ok(rewriteRules.includes(route), `Missing Apache route rule: ${route}`);
}

const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
assert.equal(sitemapUrls.length, expectedRoutes.length, "Sitemap must contain every configured SEO route");
for (const route of expectedRoutes) {
  const expectedUrl = `https://nestroamholidays.com${route === "/" ? "/" : route}`;
  assert.ok(sitemapUrls.includes(expectedUrl), `Missing sitemap URL: ${expectedUrl}`);
}

const generator = await readFile(new URL("./generate-seo-pages.mjs", import.meta.url), "utf8");
assert.ok(generator.includes("buildPrerenderedBody"), "Static SEO HTML should include a prerendered heading and intro");

console.log(`SEO config checks passed for ${expectedRoutes.length} routes.`);
