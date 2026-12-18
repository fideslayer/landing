import assert from "node:assert/strict";
import test from "node:test";
import { packageManifestUrl, readJson } from "../shared/contract-fixtures.mjs";

test("production builds typecheck before bundling", async () => {
  const manifest = await readJson(packageManifestUrl);
  const build = manifest.scripts.build;
  const packageSafetyIndex = build.indexOf("pnpm test:package-safety");
  const typecheckIndex = build.indexOf("tsc -b");
  const bundleIndex = build.indexOf("vite build");

  assert.notEqual(
    packageSafetyIndex,
    -1,
    "The production build must run the package-safety contract suite.",
  );
  assert.notEqual(
    typecheckIndex,
    -1,
    "The production build must run the TypeScript project build.",
  );
  assert.notEqual(
    bundleIndex,
    -1,
    "The production build must bundle the landing page.",
  );
  assert.ok(
    packageSafetyIndex < typecheckIndex,
    "The production build must run package-safety contracts before typechecking so configuration regressions fail before compilation.",
  );
  assert.ok(
    typecheckIndex < bundleIndex,
    "The production build must typecheck before bundling so type errors fail before generating a deploy artifact.",
  );
});
