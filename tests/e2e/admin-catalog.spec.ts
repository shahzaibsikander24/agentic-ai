import { expect, test } from "@playwright/test";
import { login } from "./helpers";

test("an admin price change appears on the customer menu", async ({ page }) => {
  await login(page, "admin@example.com", "Admin123!");
  await page.goto("/admin/catalog");
  await page.getByLabel("Food item").selectOption("f2");
  await page.getByLabel("New price (optional)").fill("15.50");
  const updateResponse = page.waitForResponse(
    (response) =>
      response.url().includes("/api/admin/food-items/f2") &&
      response.request().method() === "PATCH",
  );
  await page.getByRole("button", { name: "Update item" }).click();
  expect((await updateResponse).ok()).toBe(true);

  await page.goto("/restaurants/r1");
  await expect(page.getByText("$15.50")).toBeVisible();
  await expect(page.getByText("$12.99")).toBeVisible();
});
