import { expect, test } from "@playwright/test";
import { addFirstDish } from "./helpers";

test("a visitor can add, change, and remove cart items", async ({ page }) => {
  await addFirstDish(page);
  await page.goto("/restaurants/r1");
  await page.getByRole("button", { name: "Add to cart" }).nth(1).click();
  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.locator("li").filter({ hasText: "Margherita Pizza" })).toBeVisible();
  await expect(page.locator("li").filter({ hasText: "Chicken Burrito" })).toBeVisible();

  const quantityInputs = page.locator('input[type="number"]');
  await quantityInputs.first().fill("2");
  await page.getByRole("button", { name: "Update" }).first().click();
  await expect(page.locator("li").filter({ hasText: "Margherita Pizza" })).toContainText("2 x");

  await page.getByRole("button", { name: "Remove" }).first().click();
  await expect(page.locator("li").filter({ hasText: "Margherita Pizza" })).toHaveCount(0);
});
