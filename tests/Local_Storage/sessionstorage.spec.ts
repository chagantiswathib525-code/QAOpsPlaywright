import {chromium} from "@playwright/test"
import fs from "fs"

const session_path = "./storage_data/sessiondata.json";

async function sessionStorage() {

    const browser = await chromium.launch({headless : false});
    const context = await browser.newContext();
    const page = await context.newPage();

    page.goto("https://sdetqa.vercel.app/login_app");

    await page.locator('#username').fill('admin');
    await page.locator("#password").fill('admin123');
    await page.getByLabel("⏳ Session").check();
    await page.getByRole('button', {name : ' Login'}).click();

    await page.waitForTimeout(2000);

    await page.waitForSelector('text=Dashboard Welcome', {state :'visible'});

    //capturing session data (imp)
    const storage_session = await page.evaluate( () =>{
        return sessionStorage;
    })

    fs.writeFileSync(session_path, JSON.stringify(storage_session, null, 2));

    await browser.close();
 
}

sessionStorage()