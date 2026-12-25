import assert from "node:assert/strict";
import test from "node:test";
import { readText } from "../shared/contract-fixtures.mjs";

const prerenderTsxUrl = new URL(
  "../../src/entry/prerender.tsx",
  import.meta.url,
);
const prerenderUrl = new URL("../prerender.mjs", import.meta.url);

test("renderDocument and renderNotFound refuse a template with no head", async () => {
  const source = await readText(prerenderTsxUrl);
  const guards =
    source.match(/if \(!template\.includes\("<\/head>"\)\)/g) ?? [];

  assert.equal(
    guards.length,
    2,
    "renderDocument and renderNotFound must each throw when the template has no </head>, or their pages lose the head tags silently.",
  );
});

test("the build keeps the one-h1 and title checks on the home page", async () => {
  const prerender = await readText(prerenderUrl);

  assert.match(
    prerender,
    /Home page must have exactly one h1\./,
    "The build must fail when the home page does not have exactly one h1.",
  );
  assert.match(
    prerender,
    /Home page title is missing from the built HTML\./,
    "The build must fail when the built home page lacks its title.",
  );
});
