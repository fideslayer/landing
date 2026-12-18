import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";

const sourcePath = fileURLToPath(
  new URL("../../src/url/resolve-app-url.ts", import.meta.url),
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
const { default: defaultAppUrl, resolveAppUrl } = await import(moduleUrl);
const configuredAppUrl = defaultAppUrl.replace("app", "staging");

test("resolveAppUrl falls back to the default when undefined", () => {
  assert.equal(resolveAppUrl(), defaultAppUrl);
});

test("resolveAppUrl falls back to the default when empty", () => {
  assert.equal(resolveAppUrl(""), defaultAppUrl);
});

test("resolveAppUrl falls back to the default when whitespace-only", () => {
  assert.equal(resolveAppUrl(" ".repeat(3)), defaultAppUrl);
});

test("resolveAppUrl trims and returns a configured URL", () => {
  assert.equal(resolveAppUrl(`  ${configuredAppUrl}  `), configuredAppUrl);
});

test("resolveAppUrl falls back when mixed whitespace contains no URL", () => {
  assert.equal(resolveAppUrl("\t\r\n \u00A0"), defaultAppUrl);
});

test("resolveAppUrl trims mixed whitespace without rewriting URL components", () => {
  const url = `${configuredAppUrl}/workspace/?next=%2Fflows#reports`;
  assert.equal(resolveAppUrl(`\t\r\n ${url}\u00A0\n`), url);
});
