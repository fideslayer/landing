import { expect, test } from "@playwright/test";

test("reduced motion renders the completed product crawl", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });

  const graph = page.getByLabel("Agents crawl product flows to map edge cases");
  await expect(graph).toContainText("Crawling product map 1000/1000");
  await expect(graph.locator(".svg-graph-node")).toHaveCount(360);
});
