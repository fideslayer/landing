import assert from "node:assert/strict";
import test from "node:test";
import { readText } from "../shared/contract-fixtures.mjs";

const llmsUrl = new URL("../../public/llms.txt", import.meta.url);
const indexUrl = new URL("../../index.html", import.meta.url);
const prerenderUrl = new URL("../prerender.mjs", import.meta.url);

test("llms.txt ships from public so the build copies it into dist", async () => {
  const llms = await readText(llmsUrl);

  assert.match(
    llms,
    /^# FidesLayer$/m,
    "public/llms.txt must exist and start with the FidesLayer heading.",
  );
});

test("the compare page entry in llms.txt names the managed QA group", async () => {
  const llms = await readText(llmsUrl);

  assert.match(
    llms,
    /\[Compare\]\([^)]*\/compare\/\):[^\n]*managed QA and do-it-yourself/i,
    "The Compare link must name every comparison group, including managed QA and do-it-yourself tools.",
  );
});

test("the build fails when dist/llms.txt is missing", async () => {
  const prerender = await readText(prerenderUrl);

  assert.match(
    prerender,
    /access\(join\(dist, "llms\.txt"\)\)\.catch\(\(\) => \{\s*throw /,
    "The post-build step must check that dist/llms.txt exists.",
  );
});

test("the JSON-LD block in index.html parses and declares Organization and WebSite", async () => {
  const html = await readText(indexUrl);
  const block = html.match(
    /<script type="application\/ld\+json">(?<json>[\s\S]*?)<\/script>/,
  );

  assert.ok(block, "index.html must carry a JSON-LD block.");

  const data = JSON.parse(block.groups.json);
  assert.ok(
    Array.isArray(data["@graph"]),
    "index.html JSON-LD must have an @graph array.",
  );
  const types = new Set(data["@graph"].map((node) => node["@type"]));

  assert.ok(types.has("Organization"));
  assert.ok(types.has("WebSite"));
});
