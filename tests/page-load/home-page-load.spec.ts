import { expect, test } from "@playwright/test";

// Listen before navigation so requests fired while the HTML is parsed are recorded.
test("home page load: no request fails", async ({ page }) => {
  const failed: string[] = [];
  page.on("requestfailed", (request) => {
    failed.push(`${request.method()} ${request.url()}`);
  });

  await page.goto("/", { waitUntil: "load" });
  await expect(page.locator("#root")).toBeVisible();

  expect(failed).toEqual([]);
});
