import { expect, test } from "@playwright/test";
import { placeOrder } from "./helpers";

test("a signed-in customer can place an order with the displayed total", async ({
  page,
}) => {
  const orderId = await placeOrder(page);
  await expect(page).toHaveURL(new RegExp(`/orders/${orderId}/confirmation$`));
  await expect(page.getByText("Total: $12.99")).toBeVisible();
  await expect(page.getByText("pending").first()).toBeVisible();
});
