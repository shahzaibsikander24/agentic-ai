import { expect, test } from "@playwright/test";

const pages = ["/", "/restaurants", "/search", "/cart"];

for (const path of pages) {
  test(`${path} has no horizontal scrolling`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
    await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
  });
}

test("buttons have accessible names", async ({ page }) => {
  await page.goto("/restaurants/r1");
  const buttons = page.getByRole("button");
  const count = await buttons.count();
  expect(count).toBeGreaterThan(0);
  for (let index = 0; index < count; index += 1) {
    const button = buttons.nth(index);
    const name = await button.evaluate(
      (element) =>
        element.getAttribute("aria-label") ??
        element.textContent?.trim() ??
        "",
    );
    expect(name.length).toBeGreaterThan(0);
  }
});
