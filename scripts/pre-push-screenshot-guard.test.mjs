import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const prePushHookUrl = new URL("../.husky/pre-push", import.meta.url);

async function readPrePushHook() {
  // The URL is a module-local constant, not caller-controlled input.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  return readFile(prePushHookUrl, "utf8");
}

test("pre-push blocks both tracked and untracked screenshot baseline churn", async () => {
  const hook = await readPrePushHook();

  assert.match(
    hook,
    /if ! git diff --quiet -- docs\/screenshots\/pre-push; then/,
    "The pre-push hook must reject unstaged changes to tracked screenshot baselines.",
  );
  assert.match(
    hook,
    /git ls-files --others --exclude-standard -- docs\/screenshots\/pre-push/,
    "The pre-push hook must reject untracked screenshot baselines.",
  );
});

test("pre-push regenerates screenshots before verifying them", async () => {
  const hook = await readPrePushHook();

  const lintStagedIndex = hook.indexOf(
    "pnpm exec lint-staged --diff=HEAD^...HEAD",
  );
  const screenshotsTestIndex = hook.indexOf("pnpm screenshots:test");

  assert.notEqual(
    lintStagedIndex,
    -1,
    "The pre-push hook must run lint-staged to regenerate screenshot baselines.",
  );
  assert.notEqual(
    screenshotsTestIndex,
    -1,
    "The pre-push hook must run screenshots:test to verify screenshot baselines.",
  );
  assert.ok(
    lintStagedIndex < screenshotsTestIndex,
    "lint-staged must regenerate screenshot baselines before screenshots:test verifies them.",
  );
});
