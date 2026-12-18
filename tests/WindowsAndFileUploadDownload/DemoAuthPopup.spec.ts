import {test, expect} from "@playwright/test";

//way-1
//normal way directly mentioning username and password in url itself
test("Auth popup", async ({browser}) =>{
        
    const new_context = await browser.newContext();
    const new_page = await new_context.newPage();
    await new_page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth");
    await new_page.close();
})

//way-2
//handling auth pop using browser context
test("auth popup using context", async ({browser}) =>{

    const context = await browser.newContext(
        {
            httpCredentials : 
            {
                username : 'admin',
                password : 'admin'
            }

        }
    );
    const page = await context.newPage();
    await page.goto("https://the-internet.herokuapp.com/basic_auth");

})

