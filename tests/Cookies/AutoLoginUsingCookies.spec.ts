//test : 1
// open browser -> login -> save cookies

//test: 2
//open browser -> load new cookies --> verify automatic NavigatorLogin

import {test, expect} from "@playwright/test"
import fs from "fs";

const cookies_storage = "./storage_data/cookies.data.json";
const url = "https://sdetqa.vercel.app/login_app";

//makes serial execution possible
test.describe.configure({mode: 'serial'})

test("login and save cookies", async ({browser}) =>{

    const context = await browser.newContext();
    const page =  await context.newPage();
    await page.goto(url)

    await page.locator('#username').fill('admin');
    await page.locator("#password").fill('admin123');
    await page.getByRole('radio', {name :'Cookie'}).check();
    await page.getByRole('button', {name : ' Login'}).click();

     const cookies = await context.cookies();

     await expect(page.locator("div.greeting")).toHaveText('Dashboard Welcome');

    //converting object format cookies data  into JSON file format by not missing any parameter and by giving 2 tint space
    fs.writeFileSync(cookies_storage, JSON.stringify(cookies, null, 2));
    console.log("Cookies saved");
    await page.waitForTimeout(3000);
})


test("login with saved info", async ({browser}) =>{

     const context = await browser.newContext();

     //converting cookies available in json format to object format
     const fetched_cookies = JSON.parse(fs.readFileSync(cookies_storage,'utf-8'));

     context.addCookies(fetched_cookies);

     const page =  await context.newPage();
     await page.goto(url)

     await expect(page.locator("div.greeting")).toHaveText('Dashboard Welcome');

     await page.waitForTimeout(3000);

})