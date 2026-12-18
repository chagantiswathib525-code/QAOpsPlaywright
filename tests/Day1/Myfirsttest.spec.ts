import {test,expect} from "@playwright/test";

test("Verify Page Title", async ({page})=>{

await page.goto("https://www.google.com/");

let mytitle:string = await page.title();
console.log("Title of page", mytitle);

await expect(page).toHaveTitle("Google");

})