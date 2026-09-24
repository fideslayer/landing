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

test("CI pins third-party actions to immutable commit SHAs", async () => {
  const workflow = await readText(ciWorkflowUrl);
  const pinnedActions = {
    "actions/checkout": "11d5960a326750d5838078e36cf38b85af677262",
    "pnpm/action-setup": "f40ffcd9367d9f12939873eb1018b921a783ffaa",
    "actions/setup-node": "49933ea5288caeca8642d1e84afbd3f7d6820020",
    "actions/upload-artifact": "ea165f8d65b6e75b540449e92b4886f43607fa02",
    "actions/download-artifact": "d3f86a106a0bac45b974a628896c90dbdf5c8093",
    "cloudflare/wrangler-action": "9acf94ace14e7dc412b076f2c5c20b8ce93c79cd",
  };

  for (const [action, sha] of Object.entries(pinnedActions)) {
    assert.ok(
      workflow.includes(`uses: ${action}@${sha}`),
      `CI must pin ${action} to commit ${sha}.`,
    );
  }

  for (const action of Object.keys(pinnedActions)) {
    const [, ...versionSuffixes] = workflow.split(`uses: ${action}@v`);
    const hasMutableVersionTag = versionSuffixes.some((suffix) =>
      /[0-9]/u.test(suffix.charAt(0)),
    );

    assert.ok(
      !hasMutableVersionTag,
      `CI must not reference ${action} by a mutable version tag.`,
    );
  }
});
