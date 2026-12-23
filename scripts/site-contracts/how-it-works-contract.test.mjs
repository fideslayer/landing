import assert from "node:assert/strict";
import test from "node:test";
import { readText } from "../shared/contract-fixtures.mjs";

const appUrl = new URL("../../src/entry/app.tsx", import.meta.url);
const stylesUrl = new URL("../../src/styles.css", import.meta.url);

test("the How it works cards show tool names as secondary text", async () => {
  const app = await readText(appUrl);
  const steps = app.match(/<ol className="steps">[\s\S]*?<\/ol>/);
  assert.ok(steps, "The How it works steps list must exist.");

  assert.doesNotMatch(
    steps[0],
    /className="mono"/,
    "Tool names in the step cards must not use the primary mono style.",
  );
  const secondary = steps[0].match(/className="tool-names"/g) ?? [];
  assert.equal(
    secondary.length,
    3,
    "Each of the three step cards must show its tool names with the tool-names class.",
  );
});

test("the Flow definition appears before the first tool name on the page", async () => {
  const app = await readText(appUrl);
  const definition = app.indexOf("A Flow is a list of steps.");
  const firstToolName = app.indexOf('className="tool-names"');

  assert.ok(definition >= 0, "The hero must define a Flow.");
  assert.ok(
    definition < firstToolName,
    "The Flow definition must come before the first tool name in the page.",
  );
});

test("the tool-names style is secondary: smaller and muted", async () => {
  const styles = await readText(stylesUrl);
  assert.match(
    styles,
    /\.tool-names \{[^}]*color: var\(--muted\)[^}]*\}/,
    "The tool-names class must use the muted color.",
  );
});
