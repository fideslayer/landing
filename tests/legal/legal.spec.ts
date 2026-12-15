import { expect, test } from "@playwright/test";

// Facts that no repository states yet; each shows as a bracketed field until the owner supplies it.
const MISSING_FIELDS = [
  "[legal entity name]",
  "[postal address]",
  "[contact email address]",
  "[governing law]",
  "[courts and venue]",
  "[liability cap]",
];

const PAGES = [
  {
    path: "/privacy/",
    title: "Privacy policy",
    sections: 15,
    otherLink: { name: "Terms", href: "/terms/" },
  },
  {
    path: "/terms/",
    title: "Terms of service",
    sections: 16,
    otherLink: { name: "Privacy", href: "/privacy/" },
  },
];

for (const { path, title, sections, otherLink } of PAGES) {
  test(`${title} page has its sections, final text and a link to the other legal page`, async ({
    page,
  }) => {
    await page.goto(path, { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { level: 1, name: title }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(sections);
    await expect(page.getByText("Last updated: 2026-12-15")).toBeVisible();
    await expect(
      page.locator("footer a", { hasText: otherLink.name }),
    ).toHaveAttribute("href", otherLink.href);

    const text = await page.locator("main").innerText();
    expect(text).not.toContain("PLACEHOLDER");
    expect(text).not.toContain("TBD");
    const brackets = text.match(/\[[^\]]+\]/g) ?? [];
    for (const field of brackets) {
      expect(MISSING_FIELDS).toContain(field);
    }
  });
}
