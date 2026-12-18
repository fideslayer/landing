import assert from "node:assert/strict";
import test from "node:test";
import {
  packageManifestUrl,
  readJson,
  readText,
} from "../shared/contract-fixtures.mjs";

const ciWorkflowUrl = new URL(
  "../../.github/workflows/ci.yml",
  import.meta.url,
);

test("CI installs frozen dependencies with the manifest's Node and pnpm versions", async () => {
  const [workflow, manifest] = await Promise.all([
    readText(ciWorkflowUrl),
    readJson(packageManifestUrl),
  ]);
  const pnpmVersion = manifest.packageManager.replace("pnpm@", "");
  const nodeVersion = manifest.engines.node.replace(">=", "");
  const pnpmSetupIndex = workflow.indexOf(`npm install -g pnpm@${pnpmVersion}`);
  const nodeSetupIndex = workflow.indexOf(`node-version: ${nodeVersion}`);
  const frozenInstallIndex = workflow.indexOf(
    "- run: pnpm install --frozen-lockfile",
  );
  const lintIndex = workflow.indexOf("- run: pnpm lint");

  assert.notEqual(
    pnpmSetupIndex,
    -1,
    "CI must use the manifest's pnpm version.",
  );
  assert.notEqual(
    nodeSetupIndex,
    -1,
    "CI must use the manifest's Node baseline.",
  );
  assert.notEqual(
    frozenInstallIndex,
    -1,
    "CI must install dependencies from the immutable lockfile.",
  );
  assert.ok(
    frozenInstallIndex < lintIndex,
    "CI must install dependencies before running repository checks.",
  );
});
