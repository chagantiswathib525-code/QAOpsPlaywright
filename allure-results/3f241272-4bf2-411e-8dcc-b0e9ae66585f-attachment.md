# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: RahulShettyE2E\Assignment1.spec.ts >> login
- Location: tests\RahulShettyE2E\Assignment1.spec.ts:21:5

# Error details

```
Error: page.goto: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test"
  2  | 
  3  | let username: string;
  4  | let password : string;
  5  | 
  6  | test.beforeAll("Register", async ({browser}) =>{
  7  | 
  8  |     const context = await browser.newContext();
  9  |     const page = await context.newPage();
  10 |     await page.goto("https://eventhub.rahulshettyacademy.com/register")
  11 |     await page.locator("#register-email").fill("chswathia409@gmail.com");
  12 |     await page.locator("#register-password").fill("Test@123");
  13 |     await page.getByPlaceholder("Repeat your password").fill("Test@123")
  14 |     username = await page.locator("#register-email").inputValue();
  15 |     password = await page.locator("#register-password").inputValue();
  16 |     console.log(username)
  17 |     console.log(password)
  18 |     await page.locator("#register-btn").click();
  19 | 
  20 | })
  21 | 
  22 | test("login", async ({browser}) =>{
  23 | 
  24 |     const context = await browser.newContext();
> 25 |     const page = await context.newPage();
     |                ^ Error: page.goto: Target page, context or browser has been closed
  26 |     await page.goto("https://eventhub.rahulshettyacademy.com/login");
  27 |     await page.locator("#email").fill(username);
  28 |     await page.locator("#password").fill(password);
  29 |     await page.locator("#login-btn").click();
  30 |     expect(page.getByRole("link", {name : "Browse Events"})).toBeVisible();
  31 | 
  32 | })
```