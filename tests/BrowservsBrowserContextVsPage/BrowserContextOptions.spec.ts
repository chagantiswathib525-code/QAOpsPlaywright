import {test, expect} from "@playwright/test"

//browser options

test("context/incognito window options", async ({browser}) =>{

    const context_1 =await  browser.newContext(
           {
                colorScheme : 'dark',

                permissions : ['notifications','geolocation','microphone'],

                //language
                locale : 'en-IN',

                timezoneId :'Asia/Kolkata',

                viewport : 
                {
                    width : 1210,
                    height : 500
                },

                ignoreHTTPSErrors : true 
           })

    const page = await context_1.newPage();
    await page.goto("https://expired.badssl.com/");
    await page.waitForTimeout(15000);

})

// Page settings


test("page size settings", async ({page}) =>{

    //minimizing at page level

   await page.setViewportSize({width : 500, height : 500});
   await page.goto("https://www.google.com/")
   
   await page.waitForTimeout(3000);
})