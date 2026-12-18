# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: RahulShettyE2E\E2ETestPractice.spec.ts >> @Webst Client App login
- Location: tests\RahulShettyE2E\E2ETestPractice.spec.ts:6:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('.user__name [type=\'text\']').first()
Expected: "anshika@gmail.com"
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('.user__name [type=\'text\']').first() with timeout 5000ms
  - waiting for locator('.user__name [type=\'text\']').first()
  - Test ended.

```

```yaml
- navigation:
  - link "Automation Automation Practice":
    - /url: ""
    - heading "Automation" [level=3]
    - paragraph: Automation Practice
  - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!":
    - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - list:
    - listitem:
      - button " HOME"
    - listitem
    - listitem:
      - button " ORDERS"
    - listitem:
      - button " Cart"
    - listitem:
      - button "Sign Out"
- paragraph: Thank you for Shopping With Us
- text: order summary Order Id 6b1254a7f1e24e33a3df7fa2 Billing Address
- paragraph: anshika@gmail.com
- paragraph: Country - India
- text: Delivery Address
- paragraph: anshika@gmail.com
- paragraph: Country - India
- text: Product Ordered
- img
- text: ZARA COAT 3 by ECOM $ 11500 View Orders
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  |  
  3  |  
  4  |  
  5  |  
  6  | test('@Webst Client App login', async ({ page }) => {
  7  |    //js file- Login js, DashboardPage
  8  |    const email = "anshika@gmail.com";
  9  |    const productName = 'ZARA COAT 3';
  10 |    const products = page.locator(".card-body");
  11 |    await page.goto("https://rahulshettyacademy.com/client");
  12 |    await page.locator("#userEmail").fill(email);
  13 |    await page.locator("#userPassword").fill("Iamking@000");
  14 |    await page.locator("[value='Login']").click();
  15 |    await page.waitForLoadState('networkidle');
  16 |    await page.locator(".card-body b").first().waitFor();
  17 |    const titles = await page.locator(".card-body b").allTextContents();
  18 |    console.log(titles); 
  19 |    const count = await products.count();
  20 |    for (let i = 0; i < count; ++i) {
  21 |       if (await products.nth(i).locator("b").textContent() === productName) {
  22 |          //add to cart
  23 |          await products.nth(i).locator("text= Add To Cart").click();
  24 |          break;
  25 |       }
  26 |    }
  27 |  
  28 |    await page.locator("[routerlink*='cart']").click();
  29 |    //await page.pause();
  30 |  
  31 |    await page.locator("div li").first().waitFor();
  32 |    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  33 |    expect(bool).toBeTruthy();
  34 |    await page.locator("text=Checkout").click();
  35 |  
  36 |    await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
  37 |    const dropdown = page.locator(".ta-results");
  38 |    await dropdown.waitFor();
  39 |    const optionsCount = await dropdown.locator("button").count();
  40 |    for (let i = 0; i < optionsCount; ++i) {
  41 |       const text = await dropdown.locator("button").nth(i).textContent();
  42 |       if (text === " India") {
  43 |          await dropdown.locator("button").nth(i).click();
  44 |          break;
  45 |       }
  46 |    }
  47 |  
> 48 |    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
     |                                                              ^ Error: expect(locator).toHaveText(expected) failed
  49 |    await page.locator(".action__submit").click();
  50 |    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  51 |    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
  52 |    console.log(orderId);
  53 |  
  54 |    await page.locator("button[routerlink*='myorders']").click();
  55 |    await page.locator("tbody").waitFor();
  56 |    const rows = await page.locator("tbody tr");
  57 |  
  58 |  
  59 |    for (let i = 0; i < await rows.count(); ++i) {
  60 |       const rowOrderId:any = await rows.nth(i).locator("th").textContent();
  61 |       if (orderId?.includes(rowOrderId)) {
  62 |          await rows.nth(i).locator("button").first().click();
  63 |          break;
  64 |       }
  65 |    }
  66 |    const orderIdDetails:any = await page.locator(".col-text").textContent();
  67 |    expect(orderId?.includes(orderIdDetails)).toBeTruthy();
  68 |  
  69 | });
  70 |  
  71 |  
  72 |  
  73 |  
```