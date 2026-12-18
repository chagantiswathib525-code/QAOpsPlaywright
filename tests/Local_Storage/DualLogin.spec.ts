import {chromium} from "@playwright/test"

async function adminLogin(){

    const browser = await chromium.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://sdetqa.vercel.app/login_app");

    await page.locator('#username').fill('admin');
    await page.locator("#password").fill('admin123');
    //await page.getByRole('radio', {name :'Cookie'}).check();
    await page.getByLabel(" 💾 Local ").check();
    await page.getByRole('button', {name : ' Login'}).click();

    //vv imp applicable to only local storage and cookies
    context.storageState({path : "./storage_data/admindata.json"});

    console.log("local storage info of admin stored successfully");

}

async function testUserLogin(){

    const browser = await chromium.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://sdetqa.vercel.app/login_app");

    await page.locator('#username').fill('testuser1');
    await page.locator("#password").fill('testuser123');
    await page.getByRole('radio', {name :'Cookie'}).check();
    //await page.getByLabel(" 💾 Local ").check();
    await page.getByRole('button', {name : ' Login'}).click();

    context.storageState({path : "./storage_data/testuserdata.json"});

    console.log("cookies info of test user stored successfully");

}


adminLogin()
testUserLogin()

