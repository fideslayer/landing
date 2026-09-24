import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const prePushHookUrl = new URL("../.husky/pre-push", import.meta.url);

const SNIPPETS = {
  tracked: "if ! git diff --quiet -- docs/screenshots/pre-push; then",
  untracked:
    "git ls-files --others --exclude-standard -- docs/screenshots/pre-push",
  lintStaged: "pnpm exec lint-staged --diff=HEAD^...HEAD",
  screenshotsTest: "pnpm screenshots:test",
};

const MESSAGES = {
  tracked:
    "The pre-push hook must reject unstaged changes to tracked screenshot baselines.",
  untracked: "The pre-push hook must reject untracked screenshot baselines.",
  lintStaged:
    "The pre-push hook must run lint-staged to regenerate screenshot baselines.",
  screenshotsTest:
    "The pre-push hook must run screenshots:test to verify screenshot baselines.",
};

// eslint-disable-next-line security/detect-non-literal-fs-filename
const readPrePushHook = () => readFile(prePushHookUrl, "utf8");

function findIndex(hook, key) {
  const index = hook.indexOf(SNIPPETS[key]);
  assert.notEqual(index, -1, MESSAGES[key]);
  return index;
}

test("pre-push blocks both tracked and untracked screenshot baseline churn", async () => {
  const hook = await readPrePushHook();
  findIndex(hook, "tracked");
  findIndex(hook, "untracked");
});

test("pre-push regenerates screenshots before verifying them", async () => {
  const hook = await readPrePushHook();
  const lintStagedIndex = findIndex(hook, "lintStaged");
  const screenshotsTestIndex = findIndex(hook, "screenshotsTest");
  assert.ok(
    lintStagedIndex < screenshotsTestIndex,
    "lint-staged must regenerate screenshot baselines before screenshots:test verifies them.",
  );
});

test("pre-push runs both screenshot churn guards after screenshots:test", async () => {
  const hook = await readPrePushHook();
  const screenshotsTestIndex = findIndex(hook, "screenshotsTest");
  const trackedChurnGuardIndex = findIndex(hook, "tracked");
  const untrackedChurnGuardIndex = findIndex(hook, "untracked");
  assert.ok(
    screenshotsTestIndex < trackedChurnGuardIndex,
    "screenshots:test must regenerate screenshots before the tracked-churn guard checks them, or the guard would validate stale baselines.",
  );
  assert.ok(
    screenshotsTestIndex < untrackedChurnGuardIndex,
    "screenshots:test must regenerate screenshots before the untracked-churn guard checks them, or the guard would validate stale baselines.",
  );
});
