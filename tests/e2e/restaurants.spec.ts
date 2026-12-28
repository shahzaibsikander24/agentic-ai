import { expect, test } from "@playwright/test";

test("a visitor can browse a restaurant menu with prices", async ({ page }) => {
  await page.goto("/restaurants");
  await expect(page.getByRole("heading", { name: "Restaurants" })).toBeVisible();
  await page.getByRole("link", { name: "View menu" }).first().click();
  await expect(page.getByRole("heading", { name: "Margherita Pizza" })).toBeVisible();
  await expect(page.getByText("$12.99")).toBeVisible();
  await expect(page.getByRole("button", { name: "Unavailable" }).first()).toBeVisible();
});
