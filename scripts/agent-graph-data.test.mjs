import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";

const sourcePath = fileURLToPath(
  new URL("../src/agent-graph-data.ts", import.meta.url),
);
// The path is a module-local constant, not caller-controlled input.
// eslint-disable-next-line security/detect-non-literal-fs-filename
const source = readFileSync(sourcePath, "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
  fileName: sourcePath,
});
const moduleUrl = `data:text/javascript,${encodeURIComponent(outputText)}`;
const { productGraphData, productGraphCrawlTarget } = await import(moduleUrl);

test("the product graph generates exactly the crawl target's worth of nodes", () => {
  assert.equal(productGraphData.nodes.length, productGraphCrawlTarget);
});

test("the product graph has a single root with full discovery chance", () => {
  const [root] = productGraphData.nodes;

  assert.equal(root.id, "product");
  assert.equal(root.kind, "root");
  assert.equal(root.discoveryChance, 1);
  assert.equal(
    productGraphData.nodes.filter((node) => node.kind === "root").length,
    1,
    "Exactly one node must be the graph's root.",
  );
});

test("every node has a unique id", () => {
  const ids = productGraphData.nodes.map((node) => node.id);

  assert.equal(
    new Set(ids).size,
    ids.length,
    "Duplicate node ids would make links ambiguous.",
  );
});

test("the product graph is a spanning tree over its nodes", () => {
  assert.equal(
    productGraphData.links.length,
    productGraphData.nodes.length - 1,
    "A tree with N nodes must have exactly N - 1 links.",
  );
});

test("every link connects two known nodes", () => {
  const ids = new Set(productGraphData.nodes.map((node) => node.id));

  for (const link of productGraphData.links) {
    assert.ok(ids.has(link.source), `Unknown link source: ${link.source}`);
    assert.ok(ids.has(link.target), `Unknown link target: ${link.target}`);
  }
});

test("every non-root node has a discovery chance between 0 and 1", () => {
  for (const node of productGraphData.nodes) {
    if (node.id === "product") continue;

    assert.ok(
      node.discoveryChance > 0 && node.discoveryChance < 1,
      `discoveryChance for ${node.id} must be a fraction, got ${node.discoveryChance}.`,
    );
  }
});
