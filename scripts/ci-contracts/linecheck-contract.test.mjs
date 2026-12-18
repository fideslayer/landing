import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const linecheckConfigUrl = new URL("../../linecheck.yml", import.meta.url);

async function readLinecheckConfig() {
  // The URL is a module-local constant, not caller-controlled input.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  return readFile(linecheckConfigUrl, "utf8");
}

test("linecheck enforces a size limit on TypeScript source files", async () => {
  const config = await readLinecheckConfig();

  assert.match(
    config,
    /pattern:\s*"\*\*\/\*\.ts"\s*\n\s*warn:\s*\d+\s*\n[^\n]*\n\s*error:\s*\d+/,
    'linecheck must keep a warn and error threshold for "**/*.ts" so large modules fail review instead of merging silently.',
  );
});

test("linecheck enforces a size limit on TSX component files", async () => {
  const config = await readLinecheckConfig();

  assert.match(
    config,
    /pattern:\s*"\*\*\/\*\.tsx"\s*\n\s*warn:\s*\d+\s*\n[^\n]*\n\s*error:\s*\d+/,
    'linecheck must keep a warn and error threshold for "**/*.tsx" so large components fail review instead of merging silently.',
  );
});

test("linecheck excludes build output and lockfiles from size checks", async () => {
  const config = await readLinecheckConfig();

  for (const excluded of ["node_modules", "dist", "pnpm-lock.yaml"]) {
    assert.ok(
      config.includes(excluded),
      `linecheck must exclude "${excluded}" so generated or vendored content cannot trigger a false size violation.`,
    );
  }
});
