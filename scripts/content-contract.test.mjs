import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";

const sourcePath = fileURLToPath(new URL("../src/content.ts", import.meta.url));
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
const { workflowLoopParts } = await import(moduleUrl);

const stylesPath = fileURLToPath(new URL("../src/styles.css", import.meta.url));
// The path is a module-local constant, not caller-controlled input.
// eslint-disable-next-line security/detect-non-literal-fs-filename
const styles = readFileSync(stylesPath, "utf8");

test("workflowLoopParts has a positioning class in styles.css for every entry", () => {
  for (const [index] of workflowLoopParts.entries()) {
    const className = `.loop-node-${String(index + 1)} {`;
    assert.ok(
      styles.includes(className),
      `styles.css is missing ${className}, which sections.tsx assigns to workflowLoopParts[${String(index)}]`,
    );
  }
});

test("styles.css defines no extra loop-node positioning classes", () => {
  const nextUnusedClassName = `.loop-node-${String(workflowLoopParts.length + 1)} {`;
  assert.ok(
    !styles.includes(nextUnusedClassName),
    `styles.css defines ${nextUnusedClassName}, but workflowLoopParts only has ${String(workflowLoopParts.length)} entries to receive it`,
  );
});

test("workflowLoopParts entries have unique, non-empty labels", () => {
  const labels = workflowLoopParts.map((part) => part.label);
  assert.equal(
    new Set(labels).size,
    labels.length,
    "sections.tsx uses part.label as the React key; duplicate labels break list identity",
  );
  for (const label of labels) {
    assert.ok(label.trim().length > 0, "labels must not be blank");
  }
});

test("workflowLoopParts entries have non-empty detail text", () => {
  for (const part of workflowLoopParts) {
    assert.ok(part.detail.trim().length > 0, "detail must not be blank");
  }
});
