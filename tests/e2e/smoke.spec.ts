import { expect, test } from "@playwright/test";
import { placeOrder } from "./helpers";

test("the live site completes browse-to-checkout", async ({ page }) => {
  const orderId = await placeOrder(page);
  await expect(page.getByRole("heading", { name: "Order confirmation" })).toBeVisible();
  expect(orderId).toMatch(/^ord_/);
});
