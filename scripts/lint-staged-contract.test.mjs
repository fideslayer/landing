import assert from "node:assert/strict";
import test from "node:test";

const lintStagedConfigUrl = new URL(
  "../lint-staged.config.mjs",
  import.meta.url,
);

test("lint-staged regenerates screenshot baselines for staged UI changes", async () => {
  const { default: lintStagedConfig } = await import(lintStagedConfigUrl.href);

  const entries = Object.entries(lintStagedConfig);
  assert.equal(
    entries.length,
    1,
    "lint-staged must declare exactly one rule so staged UI changes have a single, predictable task.",
  );

  const [pattern, task] = entries[0];
  for (const extension of ["ts", "tsx", "css"]) {
    assert.ok(
      pattern.includes(extension),
      `The lint-staged rule must match staged "*.${extension}" sources under src/.`,
    );
  }
  assert.ok(
    pattern.startsWith("src/"),
    "The lint-staged rule must be scoped to the src/ directory.",
  );

  const command =
    typeof task === "function" ? task(["src/components/Hero.tsx"]) : task;
  assert.match(
    command,
    /playwright test .*--update-snapshots/,
    "lint-staged must refresh Playwright snapshots so the pre-push screenshot check has current baselines to verify.",
  );
});
