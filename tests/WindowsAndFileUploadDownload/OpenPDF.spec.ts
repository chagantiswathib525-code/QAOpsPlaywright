import {test,expect} from "@playwright/test"

//way1
test("verify open PDF", async ({browser}) =>{

        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto("https://sdetqa.vercel.app/autoplay");

        const [open_pdf] = await Promise.all
        ([
        context.waitForEvent('page'),
        await page.getByRole('button', {name :'Open PDF'}).click()
        ])

        console.log(await open_pdf.url());
        console.log(await open_pdf.title());
        console.log(await context.pages().length);
        await context.close();
})


//way2
test("browser context", async ({page}) =>{

        await page.goto("https://sdetqa.vercel.app/autoplay")

        const [open_pdf] = await Promise.all
        ([
        page.context().waitForEvent('page'),
        page.getByRole('button', {name : 'Open PDF'}).click()
        ])
        console.log(await open_pdf.url());
        console.log(await open_pdf.title());
        console.log(await page.context().pages().length);
})