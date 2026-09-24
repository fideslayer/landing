import assert from "node:assert/strict";
import test from "node:test";
import { packageManifestUrl, readJson } from "./contract-fixtures.mjs";

test("production builds typecheck before bundling", async () => {
  const manifest = await readJson(packageManifestUrl);
  const build = manifest.scripts.build;
  const typecheckIndex = build.indexOf("tsc -b");
  const bundleIndex = build.indexOf("vite build");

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
    typecheckIndex < bundleIndex,
    "The production build must typecheck before bundling so type errors fail before generating a deploy artifact.",
  );
});
