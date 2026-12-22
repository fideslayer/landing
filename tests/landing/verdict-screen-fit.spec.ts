import { expect, test } from "@playwright/test";

const viewportWidths = [320, 390, 719, 720, 768, 775, 1024, 1440];

test("verdict screen fills its frame at every viewport width", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  for (const width of viewportWidths) {
    await page.setViewportSize({ width, height: 900 });
    await expect(async () => {
      const sizes = await page.$$eval(".proof-frame", (frames) =>
        frames.map((frame) => {
          const screen = frame.querySelector(".proof-screen");
          const frameRect = frame.getBoundingClientRect();
          const screenRect = screen?.getBoundingClientRect();
          return {
            frameWidth: frameRect.width,
            frameHeight: frameRect.height,
            screenWidth: screenRect?.width ?? 0,
            screenHeight: screenRect?.height ?? 0,
          };
        }),
      );
      expect(sizes.length).toBeGreaterThan(0);
      for (const size of sizes) {
        expect(Math.abs(size.screenWidth - size.frameWidth)).toBeLessThan(1);
        expect(Math.abs(size.screenHeight - size.frameHeight)).toBeLessThan(1);
      }
    }).toPass();
  }
});
