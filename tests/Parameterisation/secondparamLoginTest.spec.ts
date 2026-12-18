import {test, expect} from "@playwright/test"

//During less data we can do testing in this way..this is not real time scenario

const loginTestData: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"],
    ["invaliduser@example.com", "test321", "invalid"],
    ["validuser@example.com", "testxyz", "invalid"],
    ["", "", "invalid"],
];

for (const [email, password, validity] of loginTestData) {

    test.describe("Login Validation", async ()=> {

            test(`login ${email} and ${password}` , async({page}) =>{

           await page.goto('https://demowebshop.tricentis.com/login');

            // Fill login form
            await page.locator('#Email').fill(email);
            await page.locator('#Password').fill(password);
            await page.locator('input[value="Log in"]').click();

            if(validity.toLocaleLowerCase() === 'valid'){

                // Assert logout link is visible - indicates successful login
                const logoutLink = page.locator('a[href="/logout"]');
                await expect(logoutLink).toBeVisible({ timeout: 5000 });

            }
            else{

                // Assert error message is visible in login screen
                const errorMessage = page.locator('.validation-summary-errors');
                await expect(errorMessage).toBeVisible({ timeout: 5000 });

                 // Assert user is still on the login page
                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
            }


            })


    })



    
}