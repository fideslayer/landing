import { expect, test } from "@playwright/test";

test("landing page keeps keyboard focus on visible interactive controls", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });

  const focusedControls: string[] = [];
  for (let index = 0; index < 24; index += 1) {
    await page.keyboard.press("Tab");
    const control = await page.evaluate(() => {
      const element = document.activeElement;
      if (!(element instanceof HTMLElement) || element === document.body)
        return null;
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        label:
          element.getAttribute("aria-label") ??
          element.textContent?.trim().slice(0, 80) ??
          element.tagName,
        visible:
          rect.width > 0 &&
          rect.height > 0 &&
          style.visibility !== "hidden" &&
          style.display !== "none",
        inViewport: rect.bottom >= 0 && rect.top <= window.innerHeight,
        tag: element.tagName,
      };
    });

    if (control) {
      expect(
        control.visible,
        `${control.label} must be visible when focused`,
      ).toBe(true);
      expect(
        control.inViewport,
        `${control.label} must be scrolled into view when focused`,
      ).toBe(true);
      focusedControls.push(`${control.tag}:${control.label}`);
    }
  }

  expect(focusedControls.length).toBeGreaterThan(5);
});
