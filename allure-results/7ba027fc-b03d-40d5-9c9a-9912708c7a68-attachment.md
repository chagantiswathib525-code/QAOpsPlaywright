# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: RahulShettyE2E\E2ETestPractice.spec.ts >> E2E Test Scenario
- Location: tests\RahulShettyE2E\E2ETestPractice.spec.ts:6:5

# Error details

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for locator('div.banner .headcolor')

```

# Test source

```ts
  1  | import {test,expect, chromium} from "@playwright/test"
  2  | 
  3  | let username = "";
  4  | let password = "";
  5  | 
  6  | test("E2E Test Scenario", async ({browser}) =>{
  7  | 
  8  |     const context = await browser.newContext();
  9  |     const page = await context.newPage();
  10 | 
  11 |     await page.goto("https://rahulshettyacademy.com/client/")
  12 | 
  13 |     //Registering
  14 |     await page.waitForLoadState('networkidle');
  15 |     await page.locator("a.btn1").click();
  16 | 
  17 |     await page.locator("#firstName").fill("chitti");
  18 |     await page.locator("#userEmail").fill("chitti@gmail.com");
  19 |     username = await page.locator("#userEmail").inputValue();
  20 |     await page.locator("#userMobile").fill('9876544567')
  21 | 
  22 |     const dropdown = await page.locator("[formcontrolname='occupation']")
  23 |     dropdown.selectOption("3: Engineer");
  24 | 
  25 |     await page.locator("#userPassword").fill("test@123");
  26 |     await page.locator("#confirmPassword").fill("test@123");
  27 |     password = await page.locator("#confirmPassword").inputValue();
  28 |     await page.locator("input[type='checkbox']").check();
  29 |     await page.locator('#login').click();
  30 | 
  31 |     console.log(username)
  32 |     console.log(password)
  33 | 
> 34 |     console.log(await page.locator('div.banner .headcolor').textContent());
     |                                                             ^ Error: locator.textContent: Target page, context or browser has been closed
  35 |     await page.pause();
  36 | 
  37 | })
  38 | 
  39 | 
  40 | test("Login Test", async () =>{
  41 | 
  42 |     const product_name = 'Laptop';
  43 | 
  44 |     const browser = await chromium.launch();
  45 |     const context = await browser.newContext();
  46 |     const page = await context.newPage();
  47 | 
  48 |     await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
  49 |     await page.locator("#userEmail").fill("anshika@gmail.com");
  50 |     await page.locator("#userPassword").fill("Iamking@000")
  51 |     await page.locator("#login").click();
  52 | 
  53 |     await expect(page.locator("button[routerlink*='dashboard']").first()).toBeVisible();
  54 | 
  55 |     const header_values = await page.locator('.row .card b').allTextContents();
  56 |     console.log(header_values);
  57 | 
  58 |     const add_to_cart_array = await page.locator("section#products .row .w-10");
  59 | 
  60 |     for(let i = 0; i<header_values.length; i++){
  61 |         if(header_values[i] === product_name){
  62 |             await add_to_cart_array.nth(i).click();
  63 |         }
  64 |     }
  65 | 
  66 |     await page.locator("button[routerlink*='cart']").click();
  67 |     const cart_item_text = await page.locator(".cartSection h3").textContent();
  68 |     expect(cart_item_text).toStrictEqual(product_name)
  69 | 
  70 |     await page.locator("//button[text()='Buy Now']").click();
  71 |     await page.waitForLoadState('networkidle')
  72 | 
  73 |     console.log(await page.locator(".item__details .item__title").textContent());
  74 | 
  75 |     await page.locator("//div[text()='CVV Code ']//parent::div[1]//input").fill('3672')
  76 |     await page.locator("//div[text()='Name on Card ']//parent::div[1]//input").fill("Rahul")
  77 |     await page.locator("//div[text()='Apply Coupon ']//parent::div[1]//input").fill("lulu")
  78 |     await page.locator("//button[text()='Apply Coupon']").click();
  79 | 
  80 |     const country = 'India';
  81 | 
  82 |     await page.locator("//input[@placeholder='Select Country']").fill(country);
  83 |     await page.waitForTimeout(2000);
  84 | 
  85 |     console.log(await page.locator("//a[text()='Place Order ']").isVisible())
  86 |     console.log(await page.locator("//a[text()='Place Order ']").isEnabled())
  87 |     await page.locator("//a[text()='Place Order ']").click();
  88 | 
  89 | 
  90 | 
  91 |     console.log(await page.locator("h1.hero-primary").textContent());
  92 |     const order_id = await page.locator(".ng-star-inserted label").last().textContent();
  93 |     console.log(order_id)
  94 |     await page.pause();
  95 | })
  96 | 
```