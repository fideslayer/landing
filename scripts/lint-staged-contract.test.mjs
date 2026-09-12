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
  const patternMatch = pattern.match(
    /^src\/\*\*\/\*\.\{(?<extensions>[a-z,]+)\}$/,
  );
  assert.ok(
    patternMatch,
    'The lint-staged rule must be the glob "src/**/*.{<extensions>}" so it only ever covers src/ source files.',
  );

  const extensions = patternMatch.groups.extensions.split(",").toSorted();
  assert.deepEqual(
    extensions,
    ["css", "ts", "tsx"],
    "The lint-staged rule must match exactly TypeScript, TSX, and CSS sources under src/ — no more, no fewer extensions.",
  );

  const command =
    typeof task === "function" ? task(["src/components/Hero.tsx"]) : task;
  assert.match(
    command,
    /playwright test .*--update-snapshots/,
    "lint-staged must refresh Playwright snapshots so the pre-push screenshot check has current baselines to verify.",
  );
});
