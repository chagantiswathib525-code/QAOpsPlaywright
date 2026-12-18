import {test, expect, chromium} from "@playwright/test";


test("pratice new tab handling", async () => {

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.waitForLoadState('domcontentloaded');

    const [nextPage] = await Promise.all([    
         context.waitForEvent('page'),
         await page.locator('.blinkingText').first().click()
    ])

    console.log(await nextPage.title());
    console.log(await nextPage.locator("p[class*='red']").textContent());

    const text_value:any = await nextPage.locator("p[class*='red']").textContent();
    const whole_text = text_value.split("@")[1]
    const final_text:string = whole_text.split(" ")[0];
    console.log(final_text);

    await page.locator('#username').fill(final_text);


})

