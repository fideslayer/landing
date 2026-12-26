import { expect, test } from "@playwright/test";

test("landing page matches the committed visual contract", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(
    page.getByRole("heading", { name: "This page hit an unexpected error." }),
  ).toHaveCount(0);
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

test("hero explains what a Flow is", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(
    page.getByText(
      "A Flow is a list of steps. Your AI agent runs each step on the pull request",
    ),
  ).toBeVisible();
});

test("hero says sign-in uses an email code, no password", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(
    page.getByText("Sign in with an email code first. No password."),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "three setup steps" }),
  ).toHaveAttribute("href", "#setup");
});

test("Flow sentence comes before the first tool name on the rendered page", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const flow = page.locator("p", { hasText: "A Flow is a list of steps." });
  await expect(flow).toHaveCount(1);
  await expect(flow.locator(".tool-names")).toHaveCount(0);
  await expect(page.locator(".tool-names").first()).toHaveCount(1);
  const before = await flow.evaluate((element) => {
    const tool = document.querySelector(".tool-names");
    return (
      tool !== null &&
      (element.compareDocumentPosition(tool) &
        Node.DOCUMENT_POSITION_FOLLOWING) !==
        0
    );
  });
  expect(before).toBe(true);
});
