import assert from "node:assert/strict";
import test from "node:test";
import { readText } from "../shared/contract-fixtures.mjs";

const prerenderEntryUrl = new URL(
  "../../src/entry/prerender.tsx",
  import.meta.url,
);
const prerenderBuildUrl = new URL("../prerender.mjs", import.meta.url);

test("renderDocument and renderNotFound refuse a template without </head>", async () => {
  const entry = await readText(prerenderEntryUrl);

  const guards = entry.match(/!template\.includes\("<\/head>"\)/g) ?? [];
  assert.equal(
    guards.length,
    2,
    "Both renderDocument and renderNotFound must check the template for </head> before they replace it.",
  );
  assert.match(
    entry,
    /throw new PrerenderError\("page template has no <\/head>"\)/,
    "renderDocument must throw PrerenderError when the template has no </head>.",
  );
  assert.match(
    entry,
    /throw new PrerenderError\("404 template has no <\/head>"\)/,
    "renderNotFound must throw PrerenderError when the template has no </head>.",
  );
});

test("the build keeps the one-h1 check and the title check", async () => {
  const build = await readText(prerenderBuildUrl);

  assert.match(
    build,
    /\(homeHtml\.match\(\/<h1\[\\s>\]\/g\) \?\? \[\]\)\.length !== 1/,
    "The build must fail unless the home page has exactly one h1.",
  );
  assert.match(
    build,
    /homeHtml\.includes\(`<title>\$\{HOME_TITLE\}<\/title>`\)/,
    "The build must fail when the home page title is missing from the built HTML.",
  );
});
