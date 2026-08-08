import { expect, test } from "@playwright/test";

test("landing page matches the committed visual contract", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.addStyleTag({
    content:
      "*, *::before, *::after { animation: none !important; transition: none !important; }",
  });
  await expect(page).toHaveScreenshot("landing.png", {
    animations: "disabled",
    fullPage: false,
    maxDiffPixelRatio: 0.2,
    scale: "css",
  });
});
