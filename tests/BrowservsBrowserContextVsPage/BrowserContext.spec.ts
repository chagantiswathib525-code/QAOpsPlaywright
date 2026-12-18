import {test,expect, Locator} from "@playwright/test";


//limited scope, we can work on the single page only
test("page context", async ({page}) =>{

    await page.goto("https://demowebshop.tricentis.com/");
    await expect(page).toHaveTitle("Demo Web Shop");

})

//context scope is greater than page and less than browsers...we can create multiple tabs in same context(incognito window)

test("context scope", async({context}) =>{

      const page_1 =  await context.newPage();
      await page_1.goto("https://www.google.com");

      const page_2 = await context.newPage();
      await page_2.goto("https://demowebshop.tricentis.com/");

      page_1.waitForTimeout(3000);
      page_2.waitForTimeout(3000);
})

test("browser scope", async ({browser}) =>{
    const context_1 = await browser.newContext();
    const context_2 = await browser.newContext();

    const page_1 = await context_1.newPage();
    await page_1.goto("https://demowebshop.tricentis.com/")

    const page_2 = await context_1.newPage();
    await page_2.goto("https://www.google.com/")

    const page_3 = await context_2.newPage();
    await page_3.goto("https://demowebshop.tricentis.com/")

    const page_4 = await context_2.newPage();
    await page_4.goto("https://www.google.com/")

    await page_1.waitForTimeout(3000);
    await page_2.waitForTimeout(3000);

    await page_3.waitForTimeout(3000);
    await page_4.waitForTimeout(3000);

    context_1.close();
    context_2.close();

})