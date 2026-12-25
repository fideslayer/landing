import assert from "node:assert/strict";
import test from "node:test";
import { readText } from "../shared/contract-fixtures.mjs";

const prerenderTsxUrl = new URL(
  "../../src/entry/prerender.tsx",
  import.meta.url,
);
const prerenderUrl = new URL("../prerender.mjs", import.meta.url);

test("renderDocument throws when the template has no head", async () => {
  const source = await readText(prerenderTsxUrl);

  assert.match(
    source,
    /if \(!template\.includes\("<\/head>"\)\) \{\s*throw new PrerenderError\("document template has no head"\);/,
    "renderDocument must throw PrerenderError when the template has no </head>.",
  );
});

test("renderNotFound throws when the template has no head", async () => {
  const source = await readText(prerenderTsxUrl);

  assert.match(
    source,
    /if \(!template\.includes\("<\/head>"\)\) \{\s*throw new PrerenderError\("404 template has no head"\);/,
    "renderNotFound must throw PrerenderError when the template has no </head>.",
  );
});

test("the build keeps the home page h1 and title checks", async () => {
  const prerender = await readText(prerenderUrl);

  assert.ok(
    prerender.includes('"Home page must have exactly one h1."'),
    "The build must keep the one-h1 check on the home page.",
  );
  assert.ok(
    prerender.includes('"Home page title is missing from the built HTML."'),
    "The build must keep the title check on the home page.",
  );
});
