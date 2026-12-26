import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import test from "node:test";

const testsDirectoryUrl = new URL("../../tests/", import.meta.url);
// Playwright's default testMatch, ?(c|m)[jt]s?(x): .js .ts .mjs .cjs .mts .cts, and their .jsx and .tsx forms.
const specSuffix = /\.(spec|test)\.[cm]?[jt]sx?$/;

async function specFiles(directoryUrl, prefix = "") {
  const entries = await readdir(directoryUrl, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const relativePath = `${prefix}${entry.name}`;
    if (entry.isDirectory()) {
      files.push(
        ...(await specFiles(
          new URL(`${entry.name}/`, directoryUrl),
          `${relativePath}/`,
        )),
      );
    } else if (specSuffix.test(entry.name)) {
      files.push(relativePath);
    }
  }
  return files;
}

test("landing specs live in area folders, not at the top of tests/", async () => {
  const topLevel = (await readdir(testsDirectoryUrl, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && specSuffix.test(entry.name))
    .map((entry) => entry.name);

  assert.deepEqual(topLevel, []);
});

test("each spec file name is unique under tests/", async () => {
  const files = await specFiles(testsDirectoryUrl);
  const byName = new Map();
  for (const file of files) {
    const name = file.split("/").pop();
    byName.set(name, [...(byName.get(name) ?? []), file]);
  }
  const duplicates = [...byName.values()].filter((paths) => paths.length > 1);

  assert.deepEqual(duplicates, []);
});

test("the spec suffix matches each Playwright testMatch extension", () => {
  for (const name of [
    "a.spec.ts",
    "a.test.tsx",
    "a.spec.js",
    "a.test.jsx",
    "a.spec.mjs",
    "a.test.cjs",
    "a.spec.mts",
    "a.test.cts",
  ]) {
    assert.match(name, specSuffix);
  }
  assert.doesNotMatch("a.spec.json", specSuffix);
});
