import assert from "node:assert/strict";
import test from "node:test";
import { readText } from "./contract-fixtures.mjs";

const ciWorkflowUrl = new URL("../.github/workflows/ci.yml", import.meta.url);

test("CI runs the repository formatting check before validation", async () => {
  const workflow = await readText(ciWorkflowUrl);
  const formatCheckIndex = workflow.indexOf("- run: pnpm format:check");
  const buildIndex = workflow.indexOf("- run: pnpm build");

  assert.notEqual(formatCheckIndex, -1, "CI must run pnpm format:check.");
  assert.ok(
    formatCheckIndex < buildIndex,
    "Formatting must run before the build.",
  );
});
