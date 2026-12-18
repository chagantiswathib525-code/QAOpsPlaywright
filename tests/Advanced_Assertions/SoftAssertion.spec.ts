import {test,expect} from "@playwright/test"

//Hard assertion
test("Hard assertion demo", async ({page}) =>{

    await page.goto("https://demowebshop.tricentis.com/");

    //1
    await expect(page).toHaveTitle('Demo Web Shop');
    //2
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');
    //3
    const logo = page.getByAltText('Tricentis Demo Web Shop');
    expect(logo).toBeVisible();


})

//soft assertion
test("soft assertion demo", async ({page}) =>{

    await page.goto("https://demowebshop.tricentis.com/");

    //1
    await expect.soft(page).toHaveTitle('Demo Web Shop');
    //2
    await expect.soft(page).toHaveURL('https://demowebshop.tricentis.com/');
    //3
    const logo = page.getByAltText('Tricentis Demo Web Shop');
    expect.soft(logo).toBeVisible();


})