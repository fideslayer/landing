import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const tsconfigUrl = new URL("../../tsconfig.json", import.meta.url);

async function readTsconfig() {
  // The URL is a module-local constant, not caller-controlled input.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  return JSON.parse(await readFile(tsconfigUrl, "utf8"));
}

test("tsconfig rejects unused locals so dead code fails the build", async () => {
  const tsconfig = await readTsconfig();

  assert.equal(
    tsconfig.compilerOptions.noUnusedLocals,
    true,
    "noUnusedLocals must stay enabled so unused variables are caught before merge.",
  );
});

test("tsconfig rejects unused parameters so dead code fails the build", async () => {
  const tsconfig = await readTsconfig();

  assert.equal(
    tsconfig.compilerOptions.noUnusedParameters,
    true,
    "noUnusedParameters must stay enabled so unused parameters are caught before merge.",
  );
});

test("tsconfig rejects imports whose filename casing differs by platform", async () => {
  const tsconfig = await readTsconfig();

  assert.equal(
    tsconfig.compilerOptions.forceConsistentCasingInFileNames,
    true,
    "forceConsistentCasingInFileNames must stay enabled so imports work on case-sensitive file systems.",
  );
});
