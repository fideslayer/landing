import assert from "node:assert/strict";
import test from "node:test";
import { readText } from "../shared/contract-fixtures.mjs";

const pricingPageUrl = new URL(
  "../../src/pricing/pricing-page.tsx",
  import.meta.url,
);
const appUrl = new URL("../../src/entry/app.tsx", import.meta.url);
const prerenderUrl = new URL("../prerender.mjs", import.meta.url);

test("the footer links to the pricing page", async () => {
  const app = await readText(appUrl);

  assert.match(
    app,
    /href="\/pricing\/"[\s\S]*?Pricing/,
    "The footer must link to /pricing/ so visitors can find the pricing note.",
  );
});

test("the pricing page never states a price or tier", async () => {
  const page = await readText(pricingPageUrl);

  assert.doesNotMatch(
    page,
    /[$€£¥]|\bper (?:month|user|seat|year)\b|\/mo\b|\bplans?\b/i,
    "The pricing page must not invent prices, plans or tiers before the owner publishes them.",
  );
});

test("the build writes a 404 page instead of the home page", async () => {
  const prerender = await readText(prerenderUrl);

  assert.match(
    prerender,
    /writeFile\(join\(dist, "404\.html"\)/,
    "The build must write dist/404.html so unknown paths return a real 404 page.",
  );
});
