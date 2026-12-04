import { expect, test } from "@playwright/test";

const documentationUrl = "https://docs.fideslayer.com";
const defaultAppUrl = "https://app.fideslayer.com";

test("landing page falls back to the default app destination for whitespace configuration", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator(`a[href="${documentationUrl}"]`)).toHaveCount(1);
  const appCtas = page.locator(`a[href="${defaultAppUrl}"]`, {
    hasText: "Login / Register",
  });
  await expect(appCtas).toHaveCount(3);
});
