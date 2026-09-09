import { expect, test } from "@playwright/test";

test("release gate becomes ready after scrolling through its validation range", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const state = page.locator("#releaseGateState");
  const gateArm = page.locator("#gateArm");
  await expect(state).toHaveText("AGENTS VALIDATING");
  await expect(gateArm).toHaveAttribute("transform", /rotate\(0\)/);

  await page.evaluate(() => {
    const scene = document.querySelector(".release-gate-scene");
    if (!(scene instanceof HTMLElement)) {
      throw new TypeError("Release gate scene was not found.");
    }

    window.scrollTo(0, scene.offsetTop + scene.offsetHeight);
  });

  await expect(state).toHaveText("READY FOR SIGN-OFF");
  await expect(gateArm).toHaveAttribute("transform", /rotate\(-86\)/);

  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });

  await expect(state).toHaveText("AGENTS VALIDATING");
  await expect(gateArm).toHaveAttribute("transform", /rotate\(0\)/);
});
