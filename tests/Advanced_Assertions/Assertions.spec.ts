import {test, expect, FrameLocator} from "@playwright/test"

test("auto retrying assertions", async ({page}) =>{

    test.setTimeout(20000);

    test.slow()

    await page.goto("https://demowebshop.tricentis.com/");

    //1 customised timout for each element
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/", {timeout : 10000});
    //2
    await expect(page).toHaveTitle("Demo Web Shop");
    //3
    await expect(page.locator("//Tricentis Demo Web Shop")).toBeVisible({timeout :10000});

    //4 to stop default checks
    await page.locator("input[value='Search store']").fill("swathi" , {timeout :3000});

    // converting normal locator to frame locator
    const fm : FrameLocator = page.locator("input[value='Search store']").contentFrame();
    fm.locator("#btn").click();

   

})