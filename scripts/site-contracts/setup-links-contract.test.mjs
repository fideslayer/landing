import assert from "node:assert/strict";
import test from "node:test";
import { readText } from "../shared/contract-fixtures.mjs";

const appUrl = new URL("../../src/entry/app.tsx", import.meta.url);

test("the home page links each setup step to its docs page", async () => {
  const app = await readText(appUrl);

  assert.match(
    app,
    /aria-label="Set up FidesLayer"[\s\S]*?GATE_DOCS_URL[\s\S]*?MCP_DOCS_URL[\s\S]*?#prompt-title/,
    "The setup list must link to the GitHub App docs, the MCP docs and the agent prompt.",
  );
});
