//cookies information ll be stored in Json format

//few methods

//1) to get browser ---> const browser = await Chromium.launch()
//2) to get new browser context --> const context = browser.newContext();
//3) to get new page --> const page = context.newPage()
//4) to add new cookies --> context.addCookies([{json1, json2.....}])
//5) to get cookies --> context.cookies()
//6) to clear cookies --> context.clearCookies()


//browser --> context --> page

import {test, chromium} from "@playwright/test"

test("cookies demo", async () =>{

    //creating our own browser variable
    const browser = await chromium.launch();

    //creating new context
    const context =  await browser.newContext();

    //creating new page
    const page = await context.newPage();

    //launch url
    await page.goto("https://playwright.dev/");

    await context.addCookies([
        {
            name: 'username',
            value: 'swathi',
            domain: 'playwright.dev',
            path: '/',
            httpOnly: false,
            secure: true,
            sameSite: "Lax"
        },
        {
            name : 'auth_token',
            value : 'xyz@12345',
            url : 'https://example.com'
        }
    ])

    const cookies = await context.cookies();
    console.log(cookies)

    await context.clearCookies();
    console.log(await context.cookies())
    
    context.close();

    browser.close();

})

