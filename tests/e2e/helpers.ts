import { expect, type Page } from "@playwright/test";

export async function login(
  page: Page,
  email: string,
  password: string,
): Promise<void> {
  await page.goto("/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page).toHaveURL(/\/orders$/);
}

export async function addFirstDish(page: Page): Promise<void> {
  await page.goto("/restaurants");
  await page.getByRole("link", { name: "View menu" }).first().click();
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await expect(page).toHaveURL(/\/cart$/);
}

export async function placeOrder(page: Page): Promise<string> {
  await login(page, "customer@example.com", "Customer123!");
  await addFirstDish(page);
  await page.goto("/checkout");
  await page.getByRole("button", { name: "Place order" }).click();
  await expect(page.getByRole("heading", { name: "Order confirmation" })).toBeVisible();
  const match = page.url().match(/\/orders\/([^/]+)\/confirmation$/);
  expect(match).not.toBeNull();
  return match?.[1] ?? "";
}
