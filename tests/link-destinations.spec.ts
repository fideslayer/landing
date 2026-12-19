import { expect, test } from "@playwright/test";

const documentationUrl = "https://docs.fideslayer.com";
const defaultAppUrl = "https://app.fideslayer.com";

test("landing page falls back to the default app destination for whitespace configuration", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator(`a[href="${documentationUrl}"]`)).toHaveCount(3);
  const appCtas = page.locator(`a[href="${defaultAppUrl}"]`, {
    hasText: "Get started",
  });
  await expect(appCtas).toHaveCount(2);
});

test("hero shows the design-partner pilot cost line", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const hero = page.locator("section[aria-labelledby='hero-title']");
  await expect(hero).toContainText("Free during the design-partner pilot");
});

test("footer MCP link opens the MCP docs page, not the raw endpoint", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const mcpLink = page.locator("footer a", { hasText: "MCP" });
  await expect(mcpLink).toHaveAttribute(
    "href",
    "https://docs.fideslayer.com/connect-your-agent/",
  );
});
