import { expect, test } from "@playwright/test";

test("a visitor can search dishes and sees an empty state", async ({ page }) => {
  await page.goto("/search");
  await page.getByLabel("Search dishes").fill("pizza");
  await page.getByRole("button", { name: "Search" }).click();
  await expect(page.getByRole("heading", { name: "Margherita Pizza" })).toBeVisible();

  await page.getByLabel("Search dishes").fill("nothing-matches-this");
  await page.getByRole("button", { name: "Search" }).click();
  await expect(page.getByRole("heading", { name: "No dishes matched" })).toBeVisible();
});
