import assert from "node:assert/strict";
import test from "node:test";
import { readText } from "../shared/contract-fixtures.mjs";

const scriptUrl = new URL("../../public/page-view.js", import.meta.url);
const pageUrls = [
  "../../index.html",
  "../../privacy/index.html",
  "../../security/index.html",
  "../../terms/index.html",
].map((path) => new URL(path, import.meta.url));

test("page-view.js sends only on the production host", async () => {
  const script = await readText(scriptUrl);

  assert.match(
    script,
    /location\.hostname !== "fideslayer\.com"/,
    "The script must return early unless the page runs on fideslayer.com.",
  );
});

test("page-view.js honors Do Not Track and Global Privacy Control", async () => {
  const script = await readText(scriptUrl);

  assert.match(script, /navigator\.doNotTrack === "1"/);
  assert.match(script, /navigator\.globalPrivacyControl === true/);
});

test("page-view.js sends nothing while the token is empty", async () => {
  const script = await readText(scriptUrl);

  assert.match(script, /const POSTHOG_TOKEN = "";/);
  assert.match(script, /if \(!POSTHOG_TOKEN\) return;/);
});

test("page-view.js sets no cookie and uses no browser storage", async () => {
  const script = await readText(scriptUrl);

  assert.doesNotMatch(script, /document\.cookie|localStorage|sessionStorage/);
});

test("page-view.js is a classic script with no import or export statements", async () => {
  const script = await readText(scriptUrl);

  assert.doesNotMatch(script, /^\s*(?:import|export)\s/m);
});

test("each public HTML page loads page-view.js", async () => {
  const pages = await Promise.all(
    pageUrls.map(async (url) => ({ url, html: await readText(url) })),
  );

  for (const { url, html } of pages) {
    assert.match(
      html,
      /<script defer src="\/page-view\.js"><\/script>/,
      `${url.pathname} must load /page-view.js.`,
    );
  }
});
