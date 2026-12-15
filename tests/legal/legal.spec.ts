import { expect, test } from "@playwright/test";

test("privacy policy page lists its sections and links to terms", async ({
  page,
}) => {
  await page.goto("/privacy/", { waitUntil: "networkidle" });

  await expect(
    page.getByRole("heading", { level: 1, name: "Privacy policy" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(7);
  await expect(page.locator("footer a", { hasText: "Terms" })).toHaveAttribute(
    "href",
    "/terms/",
  );
});

test("terms of service page lists its sections and links to privacy", async ({
  page,
}) => {
  await page.goto("/terms/", { waitUntil: "networkidle" });

  await expect(
    page.getByRole("heading", { level: 1, name: "Terms of service" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(7);
  await expect(
    page.locator("footer a", { hasText: "Privacy" }),
  ).toHaveAttribute("href", "/privacy/");
});
