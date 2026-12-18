import {test, expect} from "@playwright/test";

test("code gen verify", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");
  await expect(page.getByRole('link', { name: 'Tricentis Demo Web Shop' })).toBeVisible();
  await page.getByRole('heading', { name: 'Welcome to our store' }).click();
}); 