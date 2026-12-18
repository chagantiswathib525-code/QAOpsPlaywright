# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: RahulShettyE2E\E2ETestPractice.spec.ts >> Login Test
- Location: tests\RahulShettyE2E\E2ETestPractice.spec.ts:40:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Laptop"
Received: Promise {}
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - navigation [ref=e5]:
      - generic [ref=e7]:
        - link "Automation Automation Practice":
          - /url: ""
          - generic [ref=e8] [cursor=pointer]:
            - heading "Automation" [level=3] [ref=e9]
            - paragraph [ref=e10]: Automation Practice
      - text: 
      - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e11] [cursor=pointer]:
        - /url: https://rahulshettyacademy.com/hyd-qa-summit
      - list [ref=e12]:
        - listitem [ref=e13] [cursor=pointer]:
          - button " HOME" [ref=e14]:
            - generic [ref=e15]: 
            - text: HOME
        - listitem
        - listitem [ref=e16] [cursor=pointer]:
          - button " ORDERS" [ref=e17]:
            - generic [ref=e18]: 
            - text: ORDERS
        - listitem [ref=e19] [cursor=pointer]:
          - button " Cart 1" [ref=e20]:
            - generic [ref=e21]: 
            - text: Cart
            - generic [ref=e22]: "1"
        - listitem [ref=e23] [cursor=pointer]:
          - button "Sign Out" [ref=e24]:
            - generic [aria-hidden] [ref=e25]: 
            - text: Sign Out
    - generic [ref=e28]:
      - generic [ref=e32]:
        - generic [ref=e33]: Laptop
        - generic [ref=e34]: $ 11500
        - generic [ref=e35]: "Quantity: 1"
        - list [ref=e37]:
          - listitem [ref=e38]: Lenova
      - generic [ref=e41]:
        - generic [ref=e42]: Payment Method
        - generic [ref=e43]:
          - generic [ref=e44] [cursor=pointer]: Credit Card
          - generic [ref=e45] [cursor=pointer]: Paypal
          - generic [ref=e46] [cursor=pointer]: SEPA
          - generic [ref=e47] [cursor=pointer]: Invoice
        - generic [ref=e48]:
          - generic [ref=e49]:
            - generic [ref=e50]: Personal Information
            - generic [ref=e52]:
              - generic [ref=e54]:
                - generic [ref=e55]: Credit Card Number
                - textbox [ref=e56]: 4542 9931 9292 2293
              - generic [ref=e57]:
                - generic [ref=e58]:
                  - generic [ref=e59]: Expiry Date
                  - combobox [ref=e60]:
                    - option "01" [selected]
                    - option "02"
                    - option "03"
                    - option "04"
                    - option "05"
                    - option "06"
                    - option "07"
                    - option "08"
                    - option "09"
                    - option "10"
                    - option "11"
                    - option "12"
                  - combobox [ref=e61]:
                    - option "01"
                    - option "02"
                    - option "03"
                    - option "04"
                    - option "05"
                    - option "06"
                    - option "07"
                    - option "08"
                    - option "09"
                    - option "10"
                    - option "11"
                    - option "12"
                    - option "13"
                    - option "14"
                    - option "15"
                    - option "16" [selected]
                    - option "17"
                    - option "18"
                    - option "19"
                    - option "20"
                    - option "21"
                    - option "22"
                    - option "23"
                    - option "24"
                    - option "25"
                    - option "26"
                    - option "27"
                    - option "28"
                    - option "29"
                    - option "30"
                    - option "31"
                - generic [ref=e62]:
                  - generic [ref=e63]: CVV Code ?
                  - textbox [ref=e64]
              - generic [ref=e66]:
                - generic [ref=e67]: Name on Card
                - textbox [ref=e68]
              - generic [ref=e69]:
                - generic [ref=e70]:
                  - generic [ref=e71]: Apply Coupon
                  - textbox [ref=e72]
                - button "Apply Coupon" [ref=e75] [cursor=pointer]
          - generic [ref=e76]:
            - generic [ref=e77]: Shipping Information
            - generic [ref=e79]:
              - generic [ref=e80]: anshika@gmail.com
              - textbox [ref=e81]: anshika@gmail.com
              - textbox "Select Country" [ref=e84]
              - generic [ref=e85]: Place Order
  - alert "Product Added To Cart" [ref=e88]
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
  34 |     console.log(await page.locator('div.banner .headcolor').textContent());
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
  68 |     await expect(cart_item_text).toStrictEqual(product_name)
  69 | 
  70 |     await page.locator("//button[text()='Buy Now']").click();
  71 |     await page.waitForLoadState('networkidle')
  72 | 
> 73 |     await expect(page.locator(".item__details .item__title").textContent()).toBe(product_name);
     |                                                                             ^ Error: expect(received).toBe(expected) // Object.is equality
  74 | 
  75 |     await page.locator("//div[text()='CVV Code ']//parent::div[1]//input").fill('3672')
  76 |     await page.locator("//div[text()='Name on Card ']//parent::div[1]//input").fill("Rahul")
  77 |     await page.locator("//div[text()='Apply Coupon ']//parent::div[1]//input").fill("lulu")
  78 |     await page.locator("//button[text()='Apply Coupon']").click();
  79 | 
  80 |     const country = 'India';
  81 | 
  82 |     await page.locator("//input[@placeholder='Select Country']").fill(country);
  83 |     const searched_prod = await page.locator("section.ng-star-inserted span").textContent()
  84 |     await expect(searched_prod).toBe(country);
  85 | 
  86 |     console.log(await page.locator("h1.hero-primary").textContent());
  87 |     const order_id = await page.locator(".ng-star-inserted label").last().textContent();
  88 |     console.log(order_id)
  89 |     await page.pause();
  90 | })
  91 | 
```