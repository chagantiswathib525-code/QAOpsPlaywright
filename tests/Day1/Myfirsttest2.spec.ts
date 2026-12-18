import {test,expect} from "@playwright/test";

test("Verify Page url", async ({page})=>{

await page.goto("https://www.google.com/");

let myurl:string = await page.url();
console.log("url of page", myurl);

await expect(page).toHaveURL(/google.com/);

})