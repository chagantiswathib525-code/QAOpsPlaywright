import {test, expect} from "@playwright/test"


/*
step - 1: capture the snapshot and save in folder but script will fail in first run
step 2, 3, 4 run again to match with the scnreenshot captured

toMatchSnapshot()
toHaveScreenshot()


*/

test("Visibility Testing", async ({page}) =>{

await page.goto("https://demowebshop.tricentis.com/");

        // it will validate the screenshot which we are taking with the snapshot which playwright takes using TMatchSnapshot method
 expect(await page.screenshot()).toMatchSnapshot("homepage.png");



//snap shot for specific element (logo)
 const logo = await page.locator("[alt ='Tricentis Demo Web Shop']")
 expect(await logo.screenshot()).toMatchSnapshot("logo.png");
})


// method 2

test("Validating snapshot using method-2", async ({page}) =>{

    page.goto("https://demowebshop.tricentis.com/")
    await expect(page).toHaveScreenshot();
})

