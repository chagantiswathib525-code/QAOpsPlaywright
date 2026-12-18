import {test, expect} from "@playwright/test"
import fs from "fs";

test("session storage demo", async ({browser}) =>{

    //read session storage from file
    const fetched_cookies = JSON.parse(fs.readFileSync("./storage_data/sessiondata.json", "UTF-8"))

    const context = await browser.newContext();

    const page = await context.newPage();

    await context.addInitScript((storage) => {
        for (const key in storage) {
            sessionStorage.setItem(key, storage[key]);
        }
    }, fetched_cookies);

    await page.goto("https://sdetqa.vercel.app/login_app");

    await page.waitForTimeout(3000);
})