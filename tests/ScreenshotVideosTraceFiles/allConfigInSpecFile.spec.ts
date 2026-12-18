

// if we configure in playwright config file --> then video, screenshot and trace files will be attached in html report by running 
//the below command

// npx playwright test tests/ScreenshotVideosTraceFiles/allConfigInSpecFile.spec.ts --project=chromium --headed 

 //use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
  //  trace: 'on',
   // screenshot : 'on',
  //  video :'on'
  //},
  
import { test, expect } from '@playwright/test'

test('screenshots from config', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');
    await page.getByRole('link', { name: 'Log in' }).click();

    await page.locator('#loginusername').fill('schag');
    await page.locator('#loginpassword').fill('test123'); //password incorrect
    await page.getByRole('button', { name: 'Log in' }).click();

    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.locator('#nameofuser')).toContainText('Welcome schag');

})
