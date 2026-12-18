import assert from "node:assert/strict";
import test from "node:test";
import { packageManifestUrl, readJson } from "../shared/contract-fixtures.mjs";

test("format check covers root TypeScript and browser-test configuration", async () => {
  const manifest = await readJson(packageManifestUrl);
  const formattedPaths = new Set(manifest.scripts["format:check"].split(" "));

  for (const file of [
    "playwright.config.ts",
    "tsconfig.json",
    "vite.config.ts",
  ]) {
    assert.ok(formattedPaths.has(file));
  }
});

test("format check covers eslint tooling config and deployment docs", async () => {
  const manifest = await readJson(packageManifestUrl);
  const formattedPaths = new Set(manifest.scripts["format:check"].split(" "));

  for (const file of ["eslint.config.js", "DEPLOYMENT.md"]) {
    assert.ok(formattedPaths.has(file));
  }
});
