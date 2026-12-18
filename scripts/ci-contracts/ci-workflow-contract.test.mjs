import assert from "node:assert/strict";
import test from "node:test";
import { readText } from "../shared/contract-fixtures.mjs";

const ciWorkflowUrl = new URL(
  "../../.github/workflows/ci.yml",
  import.meta.url,
);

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
    "actions/checkout": "3d3c42e5aac5ba805825da76410c181273ba90b1",
    "actions/setup-node": "8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce",
    "actions/upload-artifact": "cf430e030ddbb5b0abf93d22962f4752f3646cd9",
    "actions/download-artifact": "9000827ccba6bdab643e8b6fd33ac0654aef8333",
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
