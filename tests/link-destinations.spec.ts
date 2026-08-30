import { expect, test } from "@playwright/test";

const documentationUrl = "https://docs.fideslayer.com";
const defaultAppUrl = "https://app.fideslayer.com";

test("landing page keeps its product and documentation destinations", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const { VITE_APP_URL: configuredAppUrl } = process.env;
  const appUrl = configuredAppUrl?.trim() || defaultAppUrl;
  await expect(page.locator(`a[href="${documentationUrl}"]`)).toHaveCount(1);
  await expect(page.locator(`a[href="${appUrl}"]`)).toHaveCount(3);
});
