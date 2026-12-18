import {test, expect} from "@playwright/test"

let username = "chswathia409@gmail.com";
let password = "Test@123";
let webstorage:any;

/*test.beforeAll("Register", async ({browser}) =>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://eventhub.rahulshettyacademy.com/register")
    await page.locator("#register-email").fill("chswathia409@gmail.com");
    await page.locator("#register-password").fill("Test@123");
    await page.getByPlaceholder("Repeat your password").fill("Test@123")
    username = await page.locator("#register-email").inputValue();
    password = await page.locator("#register-password").inputValue();
    console.log(username)
    console.log(password)
    await page.locator("#register-btn").click();

}) */

test.beforeEach("login", async ({browser}) =>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.locator("#email").fill(username);
    await page.locator("#password").fill(password);
    await page.locator("#login-btn").click();
    await page.waitForLoadState('networkidle')
    await context.storageState({path : "assignment.json"})
    webstorage = await browser.newContext({storageState:"assignment.json"});
    await expect(page.locator('//span[text()="Browse Events →"]')).toBeVisible({timeout:5000});
   

})

test("Create a new event", async() =>{

    const date_d = Date.now();
    const eventname = `Test Event ${date_d}`;
    const page = await webstorage.newPage();
    await page.goto("https://eventhub.rahulshettyacademy.com/")
    await page.waitForLoadState('domcontentloaded')
    await page.getByRole('button', {name : "Admin"}).click();
    await page.locator("//a[text() = 'Manage Events']").first().click();
    await page.locator("#event-title-input").fill(eventname)
    await page.locator("#category").selectOption("Concert")
    await page.locator("#city").fill("Bangalore");
    await page.locator("#venue").fill("Forum Mall");
   await page.getByLabel('Event Date & Time').fill('2027-12-31T10:00');
    await page.getByLabel('Price ($)').fill('100');
    await page.getByLabel('Total Seats').fill('50');
    await page.locator("#add-event-btn").click();
    await expect(page.getByText('Event created!')).toBeVisible();
})


