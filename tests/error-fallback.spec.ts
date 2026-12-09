import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// Replace the app module with one that throws, so the real boundary renders.
test.beforeEach(async ({ page }) => {
  await page.route("**/src/app.tsx*", async (route) => {
    await route.fulfill({
      contentType: "text/javascript",
      body: 'export default function App() { throw new Error("test crash"); }',
    });
  });
});

test("error fallback shows the heading and one reload action", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.getByRole("alert")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Something broke." }),
  ).toBeVisible();
  await expect(page.getByRole("button")).toHaveCount(1);
  await expect(page.getByRole("link", { name: "Try again" })).toHaveCount(0);
});

test("reload button reloads the page", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const reloaded = page.waitForEvent("load");
  await page.getByRole("button", { name: "Reload page" }).click();
  await reloaded;
  await expect(
    page.getByRole("heading", { name: "Something broke." }),
  ).toBeVisible();
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`error fallback has no WCAG A/AA violations (${colorScheme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByRole("alert")).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
    expect(results.violations).toEqual([]);
  });
}
