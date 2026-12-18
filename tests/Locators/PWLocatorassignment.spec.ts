import {test, expect, Locator} from "@playwright/test";


// 1) getByRole

test("GetByRole", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
    let tglbtn:Locator = page.getByRole("button", {name:'Toggle Button'});
    await expect(tglbtn).toBeVisible();
    await tglbtn.click();

    let username:Locator = page.getByRole('textbox', { name: 'Username:'});
    await expect(username).toBeVisible();
    await username.fill('schag');

    let checkbx:Locator = page.getByRole("checkbox", {name: /Accept terms/});
    await expect(checkbx).toBeVisible();
    await checkbx.click();


    let prodlink:Locator = page.getByRole('menuitem', { name: 'Products' }).getByRole('link');
    await expect(prodlink).toBeVisible();
    await expect(prodlink).toBeEnabled();
    await checkbx.click();
})


//getByText

test("getByText", async({page}) =>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
    await expect(page.getByText("Another paragraph with colored text for demonstration.")).toBeVisible();
    await expect(page.getByText("Special: Unique text identifier")).toBeVisible();
    await expect(page.getByText("Submit Form")).toBeVisible();
    await page.getByText("Submit Form").click();
})

//getBylabel

test("verify label", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
    const loc:Locator = page.getByLabel("Your Age:");
    await expect(loc).toBeEditable();
    await loc.fill('6');

    await expect(page.getByLabel(" Express")).toBeVisible();
    await page.getByLabel(" Express").click();

})


// getByPlaceholder

test("verify getByPlaceHolder", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
    await page.getByPlaceholder("Enter your full name").fill("swathi chaganti");
    await page.getByPlaceholder("Type your message here...").fill("learning playwright");
    await page.getByRole("button", {name:'Search'}).click();

})

//getByAltText

test("verify getByAltTest", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
    await expect(page.getByAltText("logo image")).toBeVisible();
})

//getByTitle

test("verify getByTitle", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
    await expect(page.getByTitle("HyperText Markup Language")).toBeVisible();
    await page.getByTitle("HyperText Markup Language").click();

})

//getByTestId

test("verify getByTestID", async ({page}) => {

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
    await expect(page.getByTestId("profile-email")).toHaveText("john.doe@example.com");
    await expect(page.getByTestId("product-card-1").getByTestId("product-name")).toHaveText("Product A");
    await expect(page.getByTestId("product-card-1").getByTestId("product-price")).toHaveText("$19.99");
    await page.getByTestId("footer-button").click();
    
})