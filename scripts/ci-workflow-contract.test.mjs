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

test("CI runs accessibility lint before formatting and the build", async () => {
  const workflow = await readText(ciWorkflowUrl);
  const accessibilityLintIndex = workflow.indexOf("- run: pnpm lint:a11y");
  const formatCheckIndex = workflow.indexOf("- run: pnpm format:check");
  const buildIndex = workflow.indexOf("- run: pnpm build");

  assert.notEqual(accessibilityLintIndex, -1, "CI must run pnpm lint:a11y.");
  assert.ok(
    accessibilityLintIndex < formatCheckIndex,
    "Accessibility lint must run before formatting.",
  );
  assert.ok(
    accessibilityLintIndex < buildIndex,
    "Accessibility lint must run before the build.",
  );
});

test("CI verifies screenshot baselines after building the landing page", async () => {
  const workflow = await readText(ciWorkflowUrl);
  const buildIndex = workflow.indexOf("- run: pnpm build");
  const screenshotCheckIndex = workflow.indexOf("- run: pnpm screenshots:test");

  assert.notEqual(buildIndex, -1, "CI must run pnpm build.");
  assert.notEqual(
    screenshotCheckIndex,
    -1,
    "CI must run pnpm screenshots:test.",
  );
  assert.ok(
    buildIndex < screenshotCheckIndex,
    "Screenshot verification must run after the build.",
  );
});
