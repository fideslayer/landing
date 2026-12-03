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

const expectedValueByKind = {
  root: 10,
  flow: 6,
  surface: 4,
  edge: 3,
};

test("every node's render-size weight matches its kind", () => {
  for (const node of productGraphData.nodes) {
    assert.equal(
      node.val,
      expectedValueByKind[node.kind],
      `Unexpected val for ${node.id} of kind ${node.kind}.`,
    );
  }
});
