import assert from "node:assert/strict";
import test from "node:test";
import { prePushHookUrl, readText } from "./contract-fixtures.mjs";

async function readPrePushHook() {
  return readText(prePushHookUrl);
}

function assertStepsRunInOrder(hook, steps) {
  const positions = steps.map((step) => {
    const index = hook.indexOf(step);
    assert.ok(index !== -1, `The pre-push hook must run "${step}".`);
    return index;
  });

  assert.deepEqual(
    positions.toSorted((a, b) => a - b),
    positions,
  );
}

test("pre-push hook aborts on the first failed validation", async () => {
  const hook = await readPrePushHook();

  assert.match(hook, /^set -[a-z]*e/m);
});

test("pre-push hook runs the fast checks before the build and screenshots", async () => {
  const hook = await readPrePushHook();

  assertStepsRunInOrder(hook, [
    "pnpm format:check",
    "pnpm test:wcag",
    "pnpm validate",
    "pnpm screenshots:test",
  ]);
});

test("pre-push hook runs accessibility lint before formatting and validation", async () => {
  const hook = await readPrePushHook();

  assertStepsRunInOrder(hook, [
    "pnpm lint:a11y",
    "pnpm format:check",
    "pnpm validate",
  ]);
});
