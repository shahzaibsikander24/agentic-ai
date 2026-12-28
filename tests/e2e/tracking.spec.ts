import { expect, test } from "@playwright/test";
import { login, placeOrder } from "./helpers";

test("an admin status change is visible to the customer", async ({
  page,
  browser,
}) => {
  const orderId = await placeOrder(page);
  const baseURL = test.info().project.use.baseURL ?? "http://127.0.0.1:3000";
  const adminContext = await browser.newContext({ baseURL });
  const adminPage = await adminContext.newPage();

  try {
    await login(adminPage, "admin@example.com", "Admin123!");
    const response = await adminPage.request.post(
      `/api/admin/orders/${orderId}/status`,
      { data: { toStatus: "preparing" } },
    );
    expect(response.ok()).toBe(true);
  } finally {
    await adminContext.close();
  }

  await page.goto(`/orders/${orderId}/confirmation`);
  await expect(page.getByText("preparing").first()).toBeVisible();
  await expect(page.getByText("pending", { exact: false }).first()).toBeVisible();
});
