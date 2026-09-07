import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const packageManifestUrl = new URL("../package.json", import.meta.url);

test("package manifest prevents npm publication", async () => {
  // The URL is a module-local constant, not caller-controlled input.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  const manifest = JSON.parse(await readFile(packageManifestUrl, "utf8"));

  assert.equal(
    manifest.private,
    true,
    "The public landing package must remain private to prevent npm publication.",
  );
});
