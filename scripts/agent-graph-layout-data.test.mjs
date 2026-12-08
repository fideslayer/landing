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

test("every node has finite SVG layout coordinates and a positive weight", () => {
  for (const node of productGraphData.nodes) {
    for (const [axis, value] of Object.entries({
      fx: node.fx,
      fy: node.fy,
      fz: node.fz,
    })) {
      assert.ok(
        Number.isFinite(value),
        `${axis} for ${node.id} must be finite.`,
      );
    }
    assert.ok(node.val > 0, `val for ${node.id} must be positive.`);
  }
});
