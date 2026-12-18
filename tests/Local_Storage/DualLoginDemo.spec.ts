import {test, expect} from "@playwright/test"

test("admin login", async ({browser}) =>{

    const context = await browser.newContext({storageState : "./storage_data/admindata.json"});
    const page = await context.newPage();

    await page.goto("https://sdetqa.vercel.app/login_app");

     await page.waitForTimeout(3000);

    await expect(page.getByText("Dashboard Welcome", {exact : true})).toBeVisible();

     await expect(page.locator("#displayUser")).toHaveText('admin');

    await page.waitForSelector("#displayUser", {timeout :2000});

})


test("test user login", async ({browser}) =>{

    const context = await browser.newContext({storageState : "./storage_data/testuserdata.json"});
    const page = await context.newPage();

    await page.goto("https://sdetqa.vercel.app/login_app");

    await expect(page.getByText("Dashboard Welcome", {exact : true})).toBeVisible();

    await expect(page.locator("#displayUser")).toHaveText('testuser1');

    await page.waitForSelector("#displayUser", {timeout :2000});

    await page.waitForTimeout(3000);

})