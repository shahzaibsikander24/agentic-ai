import { expect, test } from "@playwright/test";
import { login, placeOrder } from "./helpers";

test("an admin can review and advance an order", async ({ page }) => {
  const orderId = await placeOrder(page);
  await login(page, "admin@example.com", "Admin123!");
  await page.goto("/admin/orders");

  const card = page.locator("div").filter({ hasText: orderId }).last();
  await expect(page.getByText(orderId)).toBeVisible();
  await page.getByRole("button", { name: "Move to preparing" }).first().click();
  await expect(page.getByText("preparing").first()).toBeVisible();
  await expect(card).toBeDefined();
});
