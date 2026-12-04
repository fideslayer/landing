import { expect, test } from "@playwright/test";

test("landing evidence scanner pause control toggles the scanner state", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const scanner = page.locator(".evidence-scanner-svg");
  await expect(scanner).not.toHaveClass(/is-paused/);

  await page.getByRole("button", { name: "Pause scanner" }).click();
  await expect(scanner).toHaveClass(/is-paused/);

  await page.getByRole("button", { name: "Resume scanner" }).click();
  await expect(scanner).not.toHaveClass(/is-paused/);
});
