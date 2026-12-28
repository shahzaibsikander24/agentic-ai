import { expect, test } from "@playwright/test";
import { login } from "./helpers";

test("a customer can add and delete a delivery address", async ({ page }) => {
  await login(page, "customer@example.com", "Customer123!");
  await page.goto("/account/addresses");

  await page.getByLabel("Label").fill("E2E Address");
  await page.getByLabel("Address line 1").fill("77 Test Avenue");
  await page.getByLabel("City").fill("Springfield");
  await page.getByLabel("Postal code").fill("12345");
  await page.getByRole("button", { name: "Save address" }).click();

  const card = page.locator("li").filter({ hasText: "E2E Address" });
  await expect(card).toBeVisible();
  const deleteResponse = page.waitForResponse(
    (response) =>
      response.url().includes("/api/account/addresses/") &&
      response.request().method() === "DELETE",
  );
  await card.getByRole("button", { name: "Delete" }).click();
  expect((await deleteResponse).ok()).toBe(true);
  await expect(page.locator("li").filter({ hasText: "E2E Address" })).toHaveCount(0);
});
