import {test, expect} from "@playwright/test"

test("login using cookies and local storage", async ({browser}) =>{

    const context = await browser.newContext({storageState : "./storage_data/data.json"});

    const page = await context.newPage();

    await page.goto("https://sdetqa.vercel.app/login_app");

    await expect(page.getByText("Dashboard Welcome", {exact : true})).toBeVisible();

    await page.waitForSelector("#displayUser", {timeout :2000});
    
    await page.waitForTimeout(3000);


    


})