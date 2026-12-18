import {test, expect, Locator} from "@playwright/test";

test.describe("Boot Strap", ()=>{

    test("boot start dropdown", async ({page}) =>
    {
    
    //launch page and validate
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await expect(page.getByAltText("company-branding")).toBeVisible();
    await expect(page.getByRole("heading", {name:'Login'})).toBeVisible();
    await expect(page).toHaveTitle("OrangeHRM");
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    
    //login
    await expect(page.getByPlaceholder("Username")).toBeEditable();
    await page.getByPlaceholder("Username").fill("Admin");
    await expect(page.locator("input[name='username']")).toHaveValue("Admin");

    await expect(page.getByPlaceholder("Password")).toBeEditable();
    await page.getByPlaceholder("Password").fill("admin123");
    await expect(page.locator("input[type='password']")).toHaveValue("admin123");

    await expect(page.getByRole('button',{name:'Login'})).toBeVisible();
    await expect(page.getByRole('button',{name:'Login'})).toBeEnabled();
    await page.getByRole('button',{name:'Login'}).click();

    await page.waitForTimeout(5000);

    //validating dashboard page
    await expect(page.getByRole("heading", {name : 'Dashboard'})).toBeVisible();
    await expect(page.getByRole("heading", {name : 'Dashboard'})).toHaveText("Dashboard");

    //validating PIM is visible

    await expect(page.getByRole('link', {name:'PIM'})).toBeVisible();
    await expect(page.locator("//a//span[text()='PIM']")).toBeVisible();
   
    await page.getByRole("link",{name:'PIM'}).click();

    //clicking on dropdown traingle icon
     await page.locator("form i").nth(2).click();

     //validating the dropdown is visible or not
     await expect(page.locator("//div[@role='listbox']//span").first()).toBeVisible();

     //validating the count
     await console.log(page.locator("//div[@role='listbox']//span").count());

     //get the text of all the options in the dropdown
     const loc :Locator = page.locator("//div[@role='listbox']//span");
     const options: string[] = await loc.allTextContents();
     console.log(options)

     //selecting the option from the dropdown

     for(let i = 0; i<await loc.count(); i++){
            console.log("option text content " , await loc.nth(i).textContent());

            //selecting option from the dropdown
            if(await loc.nth(i).textContent() === "QA Engineer"){
                await loc.nth(i).click();
            }
     }
    //
     console.log(await page.locator(".oxd-select-text-input").nth(2).textContent());
     console.log(await page.locator(".oxd-select-text-input").nth(2).innerText());


  })





})