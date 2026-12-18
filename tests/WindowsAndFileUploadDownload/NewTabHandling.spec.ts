import {test,expect} from "@playwright/test"

test("single tab demo", async ({browser}) =>{

    const context = await browser.newContext();
    const page =  await context.newPage();
    await page.goto("https://sdetqa.vercel.app/autoplay.html");
    
    const [newTab] = await Promise.all (
    [
    context.waitForEvent('page'),
    page.getByRole('button', {name: 'New Tab'}).click()
    ])

    console.log(await newTab.title());
    console.log(await newTab.url());

    context.close();
})

test("Window Handling", async ({browser}) =>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://sdetqa.vercel.app/autoplay.html");
    console.log("before clicking on new window", page.url());
    
    const [newWindow] = await Promise.all
        ([
                context.waitForEvent('page'),
                await page.getByRole('button', {name :'New Window'}).click()
        ])

    console.log("no of pages", await context.pages().length);
    console.log("After clicking on new window", newWindow.url());
    await expect(newWindow).toHaveTitle(/Playwright/);
    await expect(newWindow).toHaveURL(/playwright.dev/);

})