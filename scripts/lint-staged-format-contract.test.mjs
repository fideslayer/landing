import assert from "node:assert/strict";
import test from "node:test";
import { packageManifestUrl, readJson } from "./contract-fixtures.mjs";

test("format check covers the lint-staged screenshot configuration", async () => {
  const manifest = await readJson(packageManifestUrl);

  assert.match(
    manifest.scripts["format:check"],
    /\blint-staged\.config\.mjs\b/,
  );
});
