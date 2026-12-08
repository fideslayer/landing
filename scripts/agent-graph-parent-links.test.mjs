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
const { productGraphData } = await import(moduleUrl);

test("every non-root node is linked to its declared parent exactly once", () => {
  const linksByTarget = new Map(
    productGraphData.links.map((link) => [link.target, link]),
  );
  const [root] = productGraphData.nodes;

  assert.equal(
    linksByTarget.size,
    productGraphData.links.length,
    "Each node may have only one parent link.",
  );
  assert.equal(root.parentId, undefined, "The root must not declare a parent.");
  assert.equal(
    linksByTarget.has(root.id),
    false,
    "The root must not have a parent link.",
  );

  for (const node of productGraphData.nodes.slice(1)) {
    const link = linksByTarget.get(node.id);

    assert.equal(
      link?.source,
      node.parentId,
      `Parent link mismatch for ${node.id}.`,
    );
    assert.equal(
      link?.target,
      node.id,
      `Parent link target mismatch for ${node.id}.`,
    );
  }
});

test("every node reaches the root through its declared parents", () => {
  const parents = new Map(
    productGraphData.nodes.map((node) => [node.id, node.parentId]),
  );

  for (const node of productGraphData.nodes.slice(1)) {
    const visited = new Set();
    let currentId = node.id;

    while (currentId !== "product") {
      assert.equal(
        visited.has(currentId),
        false,
        `Parent cycle detected from ${node.id} at ${currentId}.`,
      );
      visited.add(currentId);
      const parentId = parents.get(currentId);
      assert.ok(parentId, `Missing parent for ${currentId}.`);
      currentId = parentId;
    }
  }
});
