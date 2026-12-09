import { expect, test } from "@playwright/test";

const mcpUrl = "https://mcp.fideslayer.com/mcp";

test.use({ permissions: ["clipboard-read", "clipboard-write"] });

test("copy agent prompt puts the MCP prompt on the clipboard", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await page.getByRole("button", { name: "Copy agent prompt" }).first().click();

  await expect(
    page.getByRole("button", { name: "Copied" }).first(),
  ).toBeVisible();
  const clipboardText = await page.evaluate(async () =>
    navigator.clipboard.readText(),
  );
  expect(clipboardText).toContain(mcpUrl);
});
