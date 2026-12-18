 import {test, expect, request} from "@playwright/test"

let webstoragecontext : any;

test.beforeAll(async ({browser})=>{

   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill("chswathia409@gmail.com");
   await page.locator("#userPassword").fill("Test@123");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await context.storageState({path : "state.json"});
   webstoragecontext = await browser.newContext({storageState : "state.json"});
   
})

 test("API Automation Using Way-2", async ({}) =>{

   const page = await webstoragecontext.newPage();
   await page.goto("https://rahulshettyacademy.com/client")
   page.waitForLoadState('domcontentloaded')
   console.log("Current URL:", page.url());
   await page.pause();
   console.log(await (page.locator("//button[@routerlink='/dashboard/']")).isVisible({timeout : 8000}));
   console.log(await page.url())

 })