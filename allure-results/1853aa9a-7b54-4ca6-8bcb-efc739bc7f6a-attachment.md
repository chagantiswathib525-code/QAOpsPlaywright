# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: RahulShettyE2E\E2ETestPractice.spec.ts >> Login Test
- Location: tests\RahulShettyE2E\E2ETestPractice.spec.ts:40:6

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('//a[text()=\'Place Order \']')
    - locator resolved to <a _ngcontent-ana-c40="" class="btnn action__submit ng-star-inserted">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div toast-component="" class="ng-tns-c4-2 ng-star-inserted ng-trigger ng-trigger-flyInOut ngx-toastr toast-success ng-animating">…</div> from <div aria-live="polite" class="overlay-container">…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div toast-component="" class="ng-tns-c4-2 ng-star-inserted ng-trigger ng-trigger-flyInOut ngx-toastr toast-success ng-animating">…</div> from <div aria-live="polite" class="overlay-container">…</div> subtree intercepts pointer events
    - retrying click action
      - waiting 100ms
    5 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div _ngcontent-ana-c11="" class="ngx-spinner-overlay ng-tns-c11-3 ng-trigger ng-trigger-fadeIn ng-star-inserted">…</div> from <ngx-spinner _nghost-ana-c11="" _ngcontent-ana-c40="" class="ng-tns-c11-3 ng-star-inserted">…</ngx-spinner> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div _ngcontent-ana-c11="" class="ngx-spinner-overlay ng-tns-c11-3 ng-trigger ng-trigger-fadeIn ng-star-inserted ng-animating">…</div> from <ngx-spinner _nghost-ana-c11="" _ngcontent-ana-c40="" class="ng-tns-c11-3 ng-star-inserted">…</ngx-spinner> subtree intercepts pointer events
  22 × retrying click action
       - waiting 500ms
       - waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <div class="ta-backdrop" _ngcontent-ana-c37=""></div> from <div _ngcontent-ana-c40="" class="user__address">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable

```

# Test source

```ts
  1   | import {test,expect, chromium} from "@playwright/test"
  2   | 
  3   | let username = "";
  4   | let password = "";
  5   | 
  6   | test("E2E Test Scenario", async ({browser}) =>{
  7   | 
  8   |     const context = await browser.newContext();
  9   |     const page = await context.newPage();
  10  | 
  11  |     await page.goto("https://rahulshettyacademy.com/client/")
  12  | 
  13  |     //Registering
  14  |     await page.waitForLoadState('networkidle');
  15  |     await page.locator("a.btn1").click();
  16  | 
  17  |     await page.locator("#firstName").fill("chitti");
  18  |     await page.locator("#userEmail").fill("chitti@gmail.com");
  19  |     username = await page.locator("#userEmail").inputValue();
  20  |     await page.locator("#userMobile").fill('9876544567')
  21  | 
  22  |     const dropdown = await page.locator("[formcontrolname='occupation']")
  23  |     dropdown.selectOption("3: Engineer");
  24  | 
  25  |     await page.locator("#userPassword").fill("test@123");
  26  |     await page.locator("#confirmPassword").fill("test@123");
  27  |     password = await page.locator("#confirmPassword").inputValue();
  28  |     await page.locator("input[type='checkbox']").check();
  29  |     await page.locator('#login').click();
  30  | 
  31  |     console.log(username)
  32  |     console.log(password)
  33  | 
  34  |     console.log(await page.locator('div.banner .headcolor').textContent());
  35  |     await page.pause();
  36  | 
  37  | })
  38  | 
  39  | 
  40  | test.only("Login Test", async () =>{
  41  | 
  42  |     const product_name = 'Laptop';
  43  | 
  44  |     const browser = await chromium.launch();
  45  |     const context = await browser.newContext();
  46  |     const page = await context.newPage();
  47  | 
  48  |     await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
  49  |     await page.locator("#userEmail").fill("anshika@gmail.com");
  50  |     await page.locator("#userPassword").fill("Iamking@000")
  51  |     await page.locator("#login").click();
  52  | 
  53  |     await page.locator("button[routerlink*='dashboard']").first().waitFor();
  54  |     await expect(page.locator("button[routerlink*='dashboard']").first()).toBeVisible();
  55  | 
  56  |     const header_values = await page.locator('.row .card b').allTextContents();
  57  |     console.log(header_values);
  58  | 
  59  |     const add_to_cart_array = await page.locator("section#products .row .w-10");
  60  | 
  61  |     for(let i = 0; i<header_values.length; i++){
  62  |         if(header_values[i] === product_name){
  63  |             await add_to_cart_array.nth(i).click();
  64  |             break;
  65  |         }
  66  |     }
  67  | 
  68  |     await page.locator("button[routerlink*='cart']").click();
  69  |     await page.locator("div li").last().waitFor()
  70  |     const cart_item_text = await page.locator(".cartSection h3").textContent();
  71  |     expect(cart_item_text).toStrictEqual(product_name)
  72  | 
  73  |     await page.locator("//button[text()='Buy Now']").click();
  74  |     await page.waitForLoadState('domcontentloaded')
  75  | 
  76  |     expect(await page.locator(".item__details .item__title")).toBeVisible();
  77  |     console.log(await page.locator(".item__details .item__title").textContent());
  78  | 
  79  |     //fill letters one by one
  80  |     await page.locator("//input[@placeholder='Select Country']").pressSequentially('Ind');
  81  | 
  82  |     const location_text = await page.locator("section.ta-results span").allTextContents();
  83  |     console.log(location_text)
  84  | 
  85  |     for(let i =0; i<location_text.length; i++){
  86  |         if(location_text[i] === 'India'){
  87  |             const location_array = await page.locator("section.ta-results").locator('button').nth(i);
  88  |             location_array.click();
  89  |             break;
  90  |         }
  91  |     }
  92  | 
  93  |     
  94  |     await page.locator("//div[text()='CVV Code ']//parent::div[1]//input").fill('3672')
  95  |     await page.locator("//div[text()='Name on Card ']//parent::div[1]//input").fill("Rahul")
  96  |     await page.locator("//div[text()='Apply Coupon ']//parent::div[1]//input").fill("lulu")
  97  |     await page.locator("//button[text()='Apply Coupon']").click();
  98  | 
  99  |     console.log(await page.locator("//a[text()='Place Order ']").isVisible())
  100 |     console.log(await page.locator("//a[text()='Place Order ']").isEnabled())
> 101 |     await page.locator("//a[text()='Place Order ']").click();
      |                                                      ^ Error: locator.click: Target page, context or browser has been closed
  102 | 
  103 |     console.log(await page.locator("h1.hero-primary").textContent());
  104 |     const order_id = await page.locator(".ng-star-inserted label").last().textContent();
  105 |     console.log(order_id)
  106 |     await page.pause();
  107 | })
  108 | 
```