import assert from "node:assert/strict";
import test, { after, before } from "node:test";
import { createServer } from "vite";
import { readText } from "../shared/contract-fixtures.mjs";

const prerenderBuildUrl = new URL("../prerender.mjs", import.meta.url);
const root = '<div id="root"></div>';
const page = `<html><head><title>Old</title></head><body>${root}</body></html>`;
const pageWithoutHeadEnd = page.replace("</head>", "");

let server;
let entry;

before(async () => {
  server = await createServer({
    appType: "custom",
    logLevel: "error",
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  });
  entry = await server.ssrLoadModule("/src/entry/prerender.tsx");
});

after(() => server?.close());

test("renderDocument fills a template and refuses one without </head>", () => {
  const { path } = entry.ROUTES[0];

  assert.match(entry.renderDocument(page, path), /<link rel="canonical"/);
  assert.throws(() => entry.renderDocument(pageWithoutHeadEnd, path), {
    name: "PrerenderError",
    message: "page template has no </head>",
  });
});

test("renderNotFound fills a template and refuses one without </head>", () => {
  assert.match(entry.renderNotFound(page), /<title>Page not found/);
  assert.throws(() => entry.renderNotFound(pageWithoutHeadEnd), {
    name: "PrerenderError",
    message: "404 template has no </head>",
  });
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
