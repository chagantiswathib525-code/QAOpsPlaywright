//function to storage cookies and local storage

import {chromium} from "@playwright/test";

async function cookies_storage() {

    const browser = await chromium.launch({headless : false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://sdetqa.vercel.app/login_app");

    await page.locator('#username').fill('admin');
    await page.locator("#password").fill('admin123');
    //await page.getByRole('radio', {name :'Cookie'}).check();
    await page.getByLabel(" 💾 Local ").check();
    await page.getByRole('button', {name : ' Login'}).click();

    await context.storageState({path : "./storage_data/data.json"});

    console.log("cookies info stored successfully");
}


cookies_storage();

