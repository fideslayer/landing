import assert from "node:assert/strict";
import test from "node:test";
import { playwrightConfigUrl, readText } from "../shared/contract-fixtures.mjs";

test("browser audits fail when their dedicated Vite port is occupied", async () => {
  const playwrightConfig = await readText(playwrightConfigUrl);

  assert.match(
    playwrightConfig,
    /command: "pnpm dev --host 127\.0\.0\.1 --port 4173 --strictPort"/,
  );
});

test("browser fallback coverage uses a whitespace-only app URL setting", async () => {
  const playwrightConfig = await readText(playwrightConfigUrl);

  assert.match(playwrightConfig, /VITE_APP_URL: "\\t"/);
});
