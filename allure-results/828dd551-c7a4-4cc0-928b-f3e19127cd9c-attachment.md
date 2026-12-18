# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DBTesting_PAVAN\001_opencart_dbtest.spec.ts >> UI validation
- Location: tests\DBTesting_PAVAN\001_opencart_dbtest.spec.ts:5:5

# Error details

```
Error: locator.fill: value: expected string, got number
```

# Page snapshot

```yaml
- generic [ref=f12e1]:
  - navigation [ref=f12e2]:
    - generic [ref=f12e3]:
      - button "$ Currency " [ref=f12e7] [cursor=pointer]:
        - strong [ref=f12e8]: $
        - text: Currency
        - generic [ref=f12e9]: 
      - list [ref=f12e11]:
        - listitem [ref=f12e12]:
          - link "" [ref=f12e13] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f12e15]:
          - link " My Account" [ref=f12e16] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/account
            - generic [ref=f12e17]: 
            - text: My Account
        - listitem [ref=f12e19]:
          - link " Wish List (0)" [ref=f12e20] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/wishlist
            - generic [ref=f12e21]: 
            - text: Wish List (0)
        - listitem [ref=f12e22]:
          - link " Shopping Cart" [ref=f12e23] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=checkout/cart
            - generic [ref=f12e24]: 
            - text: Shopping Cart
        - listitem [ref=f12e25]:
          - link " Checkout" [ref=f12e26] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=checkout/checkout
            - generic [ref=f12e27]: 
            - text: Checkout
  - banner [ref=f12e28]:
    - generic [ref=f12e30]:
      - link [ref=f12e33] [cursor=pointer]:
        - /url: http://localhost/opencart/upload/index.php?route=common/home
        - img "Your Store" [ref=f12e34]
      - generic [ref=f12e36]:
        - textbox "Search" [ref=f12e37]
        - button "" [ref=f12e39] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=f12e43] [cursor=pointer]:
        - generic [ref=f12e44]: 
        - text: 0 item(s) - $0.00
  - navigation [ref=f12e46]:
    - generic: 
    - list [ref=f12e48]:
      - listitem [ref=f12e49]:
        - link "Desktops" [ref=f12e50] [cursor=pointer]:
          - /url: http://localhost/opencart/upload/index.php?route=product/category&path=20
      - listitem [ref=f12e51]:
        - link "Laptops & Notebooks" [ref=f12e52] [cursor=pointer]:
          - /url: http://localhost/opencart/upload/index.php?route=product/category&path=18
      - listitem [ref=f12e53]:
        - link "Components" [ref=f12e54] [cursor=pointer]:
          - /url: http://localhost/opencart/upload/index.php?route=product/category&path=25
      - listitem [ref=f12e55]:
        - link "Tablets" [ref=f12e56] [cursor=pointer]:
          - /url: http://localhost/opencart/upload/index.php?route=product/category&path=57
      - listitem [ref=f12e57]:
        - link "Software" [ref=f12e58] [cursor=pointer]:
          - /url: http://localhost/opencart/upload/index.php?route=product/category&path=17
      - listitem [ref=f12e59]:
        - link "Phones & PDAs" [ref=f12e60] [cursor=pointer]:
          - /url: http://localhost/opencart/upload/index.php?route=product/category&path=24
      - listitem [ref=f12e61]:
        - link "Cameras" [ref=f12e62] [cursor=pointer]:
          - /url: http://localhost/opencart/upload/index.php?route=product/category&path=33
      - listitem [ref=f12e63]:
        - link "MP3 Players" [ref=f12e64] [cursor=pointer]:
          - /url: http://localhost/opencart/upload/index.php?route=product/category&path=34
  - generic [ref=f12e65]:
    - list [ref=f12e66]:
      - listitem [ref=f12e67]:
        - link "" [ref=f12e68] [cursor=pointer]:
          - /url: http://localhost/opencart/upload/index.php?route=common/home
      - listitem [ref=f12e70]:
        - link "Account" [ref=f12e71] [cursor=pointer]:
          - /url: http://localhost/opencart/upload/index.php?route=account/account
      - listitem [ref=f12e72]:
        - link "Register" [ref=f12e73] [cursor=pointer]:
          - /url: http://localhost/opencart/upload/index.php?route=account/register
    - generic [ref=f12e74]:
      - generic [ref=f12e75]:
        - heading "Register Account" [level=1] [ref=f12e76]
        - paragraph [ref=f12e77]:
          - text: If you already have an account with us, please login at the
          - link "login page" [ref=f12e78] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/login
          - text: .
        - generic [ref=f12e79]:
          - group "Your Personal Details" [ref=f12e80]:
            - text: "*"
            - generic [ref=f12e82]:
              - generic [ref=f12e83]: "* First Name"
              - textbox "* First Name" [ref=f12e85]:
                - /placeholder: First Name
                - text: Lolly
            - generic [ref=f12e86]:
              - generic [ref=f12e87]: "* Last Name"
              - textbox "* Last Name" [ref=f12e89]:
                - /placeholder: Last Name
                - text: pappu
            - generic [ref=f12e90]:
              - generic [ref=f12e91]: "* E-Mail"
              - textbox "* E-Mail" [active] [ref=f12e93]:
                - /placeholder: E-Mail
                - text: lolly1796638218270@gmail.com
            - generic [ref=f12e94]:
              - generic [ref=f12e95]: "* Telephone"
              - textbox "* Telephone" [ref=f12e97]:
                - /placeholder: Telephone
          - group "Your Password" [ref=f12e98]:
            - generic [ref=f12e100]:
              - generic [ref=f12e101]: "* Password"
              - textbox "* Password" [ref=f12e103]:
                - /placeholder: Password
            - generic [ref=f12e104]:
              - generic [ref=f12e105]: "* Password Confirm"
              - textbox "* Password Confirm" [ref=f12e107]:
                - /placeholder: Password Confirm
          - group "Newsletter" [ref=f12e108]:
            - generic [ref=f12e110]:
              - generic [ref=f12e111]: Subscribe
              - generic [ref=f12e112]:
                - generic [ref=f12e113] [cursor=pointer]:
                  - radio "Yes" [ref=f12e114]
                  - text: "Yes"
                - generic [ref=f12e115] [cursor=pointer]:
                  - radio "No" [checked] [ref=f12e116]
                  - text: "No"
          - generic [ref=f12e117]:
            - text: I have read and agree to the
            - link "Privacy Policy" [ref=f12e118] [cursor=pointer]:
              - /url: http://localhost/opencart/upload/index.php?route=information/information/agree&information_id=3
            - checkbox [ref=f12e119]
            - button "Continue" [ref=f12e120] [cursor=pointer]
      - complementary [ref=f12e121]:
        - generic [ref=f12e122]:
          - link "Login" [ref=f12e123] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/login
          - link "Register" [ref=f12e124] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/register
          - link "Forgotten Password" [ref=f12e125] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/forgotten
          - link "My Account" [ref=f12e126] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/account
          - link "Address Book" [ref=f12e127] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/address
          - link "Wish List" [ref=f12e128] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/wishlist
          - link "Order History" [ref=f12e129] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/order
          - link "Downloads" [ref=f12e130] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/download
          - link "Recurring payments" [ref=f12e131] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/recurring
          - link "Reward Points" [ref=f12e132] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/reward
          - link "Returns" [ref=f12e133] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/return
          - link "Transactions" [ref=f12e134] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/transaction
          - link "Newsletter" [ref=f12e135] [cursor=pointer]:
            - /url: http://localhost/opencart/upload/index.php?route=account/newsletter
  - contentinfo [ref=f12e136]:
    - generic [ref=f12e137]:
      - generic [ref=f12e138]:
        - generic [ref=f12e139]:
          - heading "Information" [level=5] [ref=f12e140]
          - list [ref=f12e141]:
            - listitem [ref=f12e142]:
              - link "About Us" [ref=f12e143] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=4
            - listitem [ref=f12e144]:
              - link "Delivery Information" [ref=f12e145] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=6
            - listitem [ref=f12e146]:
              - link "Privacy Policy" [ref=f12e147] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=3
            - listitem [ref=f12e148]:
              - link "Terms & Conditions" [ref=f12e149] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=5
        - generic [ref=f12e150]:
          - heading "Customer Service" [level=5] [ref=f12e151]
          - list [ref=f12e152]:
            - listitem [ref=f12e153]:
              - link "Contact Us" [ref=f12e154] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=information/contact
            - listitem [ref=f12e155]:
              - link "Returns" [ref=f12e156] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=account/return/add
            - listitem [ref=f12e157]:
              - link "Site Map" [ref=f12e158] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=information/sitemap
        - generic [ref=f12e159]:
          - heading "Extras" [level=5] [ref=f12e160]
          - list [ref=f12e161]:
            - listitem [ref=f12e162]:
              - link "Brands" [ref=f12e163] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=product/manufacturer
            - listitem [ref=f12e164]:
              - link "Gift Certificates" [ref=f12e165] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=account/voucher
            - listitem [ref=f12e166]:
              - link "Affiliate" [ref=f12e167] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=affiliate/login
            - listitem [ref=f12e168]:
              - link "Specials" [ref=f12e169] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=product/special
        - generic [ref=f12e170]:
          - heading "My Account" [level=5] [ref=f12e171]
          - list [ref=f12e172]:
            - listitem [ref=f12e173]:
              - link "My Account" [ref=f12e174] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=account/account
            - listitem [ref=f12e175]:
              - link "Order History" [ref=f12e176] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=account/order
            - listitem [ref=f12e177]:
              - link "Wish List" [ref=f12e178] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=account/wishlist
            - listitem [ref=f12e179]:
              - link "Newsletter" [ref=f12e180] [cursor=pointer]:
                - /url: http://localhost/opencart/upload/index.php?route=account/newsletter
      - separator [ref=f12e181]
      - paragraph [ref=f12e182]:
        - text: Powered By
        - link "OpenCart" [ref=f12e183] [cursor=pointer]:
          - /url: http://www.opencart.com
        - text: Your Store © 2026
```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test"
  2  | import {executeQuery} from "../DBTesting_PAVAN/dbClient"
  3  | import { time } from "node:console";
  4  | 
  5  | test("UI validation", async ({page}) =>{
  6  | 
  7  |     const timestamp = Date.now();
  8  | 
  9  |     const customer = {
  10 |         firstname : "Lolly",
  11 |         lastname : "pappu",
  12 |         email : `lolly${timestamp}@gmail.com`,
  13 |         phone : 9876545678,
  14 |         password : "test@123",
  15 | 
  16 |     }
  17 | 
  18 |     await page.goto("http://localhost/opencart/upload/")
  19 |     await page.locator("a[title='My Account']").click();
  20 |     await page.getByText("Register").click();
  21 | 
  22 |     await page.locator("#input-firstname").fill(customer.firstname)
  23 |     await page.locator("#input-lastname").fill(customer.lastname)
  24 |     await page.locator("#input-email").fill(customer.email)
> 25 |     await page.locator("#input-telephone").fill(customer.phone)
     |                                            ^ Error: locator.fill: value: expected string, got number
  26 |     await page.locator("#input-password").fill(customer.password)
  27 |     await page.locator("#input-confirm").fill(customer.password)
  28 |     await page.locator("input[name='agree']").check();
  29 |     await page.locator("//input[@value='Continue']").click();
  30 | 
  31 |     expect(page.locator("div#id h1")).toHaveText("Your Account Has Been Created!")
  32 |     await page.locator("//a[text()='Continue']").click();
  33 | })
```