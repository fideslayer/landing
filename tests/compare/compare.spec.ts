import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { COMPETITORS } from "../../src/compare/competitors";

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const paths = ["/compare/", ...COMPETITORS.map((c) => `/compare/${c.slug}/`)];

test("footer links to the compare hub", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(
    page.locator("footer a", { hasText: "Compare" }),
  ).toHaveAttribute("href", "/compare/");
});

for (const path of paths) {
  test(`${path} has its own SEO tags and no WCAG A/AA violations`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "FidesLayer vs",
    );
    await expect(page).toHaveTitle(/^FidesLayer vs /);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://fideslayer.com${path}`,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      `https://fideslayer.com${path}`,
    );
    await expect(
      page.locator('script[type="application/ld+json"]'),
    ).not.toHaveCount(0);
    const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
    expect(results.violations).toEqual([]);
  });
}
