import { test, expect } from '@playwright/test'


// retry using describe block in case of flaky test

test.describe.configure({retries:2})

test('screenshots from config', async ({ page }) => {

    await page.goto('https://www.demoblaze.com/index.html');
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('schag');
    await page.locator('#loginpassword').fill('test123'); //password incorrect
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.waitForTimeout(10000);
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.locator('#nameofuser')).toContainText('Welcome schag');

})

