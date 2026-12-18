import {test, expect} from "@playwright/test"
import {executeQuery} from "../DBTesting_PAVAN/dbClient"
import { time } from "node:console";


// Front end Validation

test("UI validation", async ({page, browser}) =>{

    const timestamp = Date.now();

    const customer = {
        firstname : "Lolly",
        lastname : "pappu",
        email : `lolly${timestamp}@gmail.com`,
        phone : "9876545678",
        password : "test@123",

    }

    await page.goto("http://localhost/opencart/upload/")
    await page.locator("a[title='My Account']").click();
    await page.getByText("Register").click();

    await page.locator("#input-firstname").fill(customer.firstname)
    await page.locator("#input-lastname").fill(customer.lastname)
    await page.locator("#input-email").fill(customer.email)
    await page.locator("#input-telephone").fill(customer.phone)
    await page.locator("#input-password").fill(customer.password)
    await page.locator("#input-confirm").fill(customer.password)
    await page.locator("input[name='agree']").check();
    await page.locator("//input[@value='Continue']").click();

    await page.pause();
    expect(page.locator("#content h1")).toContainText("Your Account Has Been Created!")
    await page.locator("//a[text()='Continue']").click();


    //Admin Page Validation


    const admin_page = await browser.newPage();
    await admin_page.goto("http://localhost/opencart/upload/admin/index.php?")
    await admin_page.locator("#input-username").fill("admin")
    await admin_page.locator("#input-password").fill("admin")
    await admin_page.getByRole("button", {name :"Login"}).click();
    await admin_page.locator("//button[@class='close']").click();
    await expect(admin_page.locator("div[id='content'] h1")).toHaveText("Dashboard");
    await admin_page.locator("#menu-customer").click();
    await admin_page.locator("//ul[@id='collapse5']//a[contains(text(),'Customers')]").click();

    await admin_page.locator("#input-email").fill(customer.email);
    await admin_page.locator("#button-filter").click();

    expect(await admin_page.locator("form#form-customer tbody tr td").nth(2).textContent()).toEqual(customer.email);

    //Db Validation

    const dbResult = await executeQuery("select * from oc_customer where email = ?", [customer.email] as any[])

     expect(dbResult.length).toBe(1);
    expect(dbResult[0].firstname).toBe(customer.firstname);
    expect(dbResult[0].lastname).toBe(customer.lastname);
    expect(dbResult[0].email).toBe(customer.email);
    expect(dbResult[0].status).toBe(1);
    expect(dbResult[0].date_added).not.toBeNull();

    console.log('Database Validation Successful for Customer: ', customer.email);


})

