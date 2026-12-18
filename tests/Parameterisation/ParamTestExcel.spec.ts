/* to install XLSX

npm install xlsx -- command  */

import {test, expect} from "@playwright/test";
import fs from "fs";
import * as XSLX from "xlsx"

//we need to convert XL data to JSON object array

const xl_path = "testData/data.xlsx";
const workbook = XSLX.readFile(xl_path);
const sheetname = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetname];

//converting XL sheet to Json object
 const loginData:any[] = XSLX.utils.sheet_to_json(sheet);
 console.log(loginData)

 test.describe('Login data driven test using XL', async()=> {
 
     for (const { email, password, validity } of loginData) {
             test(`Login test with email: "${email}" and password: "${password}"`, async ({ page }) => {
                 await page.goto('https://demowebshop.tricentis.com/login');
 
                 // Fill login form
                 await page.locator('#Email').fill(email);
                 await page.locator('#Password').fill(password);
                 await page.locator('input[value="Log in"]').click();
 
                 if (validity.toLowerCase() === 'valid') {
                     // Assert logout link is visible - indicates successful login
                     const logoutLink = page.locator('a[href="/logout"]');
                     await expect(logoutLink).toBeVisible({ timeout: 5000 });
                 } else {
                     // Assert error message is visible
                     const errorMessage = page.locator('.validation-summary-errors');
                     await expect(errorMessage).toBeVisible({ timeout: 5000 });
 
                     // Assert user is still on the login page
                     await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
                 }
             });
         }
 });
 

