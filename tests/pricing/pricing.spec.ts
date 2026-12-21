import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test("footer links to the pricing page", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(
    page.locator("footer a", { hasText: "Pricing" }),
  ).toHaveAttribute("href", "/pricing/");
});

test("/pricing/ states the pilot price and never shows the home page", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/pricing/", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Pricing");
  await expect(
    page.getByText("free during the design-partner pilot"),
  ).toBeVisible();
  await expect(
    page.getByText("Pilot partners are told before the pilot ends."),
  ).toBeVisible();
  await expect(
    page.getByText("limits will be listed on this page"),
  ).toBeVisible();
  await expect(page.locator("#hero-title")).toHaveCount(0);
  await expect(page).toHaveTitle(
    "FidesLayer pricing: free during the design-partner pilot",
  );
  const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
  expect(results.violations).toEqual([]);
});
