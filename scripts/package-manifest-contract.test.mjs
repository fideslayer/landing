import assert from "node:assert/strict";
import test from "node:test";
import { packageManifestUrl, readJson } from "./contract-fixtures.mjs";

async function readPackageManifest() {
  return readJson(packageManifestUrl);
}

test("package manifest prevents npm publication", async () => {
  const manifest = await readPackageManifest();

  assert.equal(manifest.private, true);
});

test("package manifest requires the documented Node.js baseline", async () => {
  const manifest = await readPackageManifest();

  assert.equal(manifest.engines?.node, ">=20");
});

test("package manifest pins pnpm to an exact version", async () => {
  const manifest = await readPackageManifest();

  assert.match(manifest.packageManager, /^pnpm@\d+\.\d+\.\d+$/);
});

test("production builds run the package-safety contract", async () => {
  const manifest = await readPackageManifest();

  assert.ok(manifest.scripts.build.startsWith("pnpm test:package-safety &&"));
});

test("format check covers the accessibility ESLint configuration", async () => {
  const manifest = await readPackageManifest();

  assert.match(
    manifest.scripts["format:check"],
    /\beslint\.a11y\.config\.js\b/,
  );
});

test("format check covers the package manifest", async () => {
  const manifest = await readPackageManifest();

  assert.match(manifest.scripts["format:check"], /\bpackage\.json\b/);
});
