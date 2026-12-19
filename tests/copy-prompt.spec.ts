import { expect, test } from "@playwright/test";

const mcpUrl = "https://mcp.fideslayer.com/mcp";

test.use({ permissions: ["clipboard-read", "clipboard-write"] });

test("copy agent prompt puts the MCP prompt on the clipboard", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name === "mobile",
    "The copy control is hidden on phone widths.",
  );

  await page.goto("/", { waitUntil: "networkidle" });

  await page
    .getByRole("button", { name: "For developers: copy agent prompt" })
    .click();

  await expect(
    page.getByRole("button", { name: "Copied" }).first(),
  ).toBeVisible();
  const clipboardText = await page.evaluate(async () =>
    navigator.clipboard.readText(),
  );
  expect(clipboardText).toContain(mcpUrl);
});

test("copy agent prompt is hidden on phone widths", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "mobile",
    "Runs only at the 390x844 phone viewport.",
  );

  await page.goto("/", { waitUntil: "networkidle" });

  const name = "For developers: copy agent prompt";
  await expect(
    page.getByRole("button", { name, includeHidden: true }),
  ).toHaveCount(1);
  await expect(page.getByRole("button", { name })).toHaveCount(0);
});

test("the first screen has one start action and the prompt sits in the setup section", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const prompt = page.getByRole("button", {
    name: "For developers: copy agent prompt",
    includeHidden: true,
  });
  await expect(prompt).toHaveCount(1);
  await expect(page.locator("header.masthead").getByRole("button")).toHaveCount(
    0,
  );
  await expect(
    page
      .getByRole("region", { name: "One prompt for your agent." })
      .getByRole("button", {
        name: "For developers: copy agent prompt",
        includeHidden: true,
      }),
  ).toHaveCount(1);
  await expect(
    page
      .locator("section[aria-labelledby='hero-title']")
      .getByRole("link", { name: "Get started" }),
  ).toHaveCount(1);
});
