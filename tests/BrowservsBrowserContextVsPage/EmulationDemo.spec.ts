import {test,expect,Locator, devices} from "@playwright/test"


//recommended
test("Emulator using spec file", async ({browser}) => {

          const context =  await browser.newContext( {...devices['iPhone 15']} );
          const page = context.newPage();

          await (await page).goto("https://www.google.com/");
          (await page).waitForTimeout(3000);

})

test("Emulator using config file", async ({page}) =>{

        await page.goto("https://demowebshop.tricentis.com/");
        await page.waitForTimeout(3000);

})


