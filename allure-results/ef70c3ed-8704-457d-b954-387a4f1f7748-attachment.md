# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DBTesting_PAVAN\001_opencart_dbtest.spec.ts >> UI validation
- Location: tests\DBTesting_PAVAN\001_opencart_dbtest.spec.ts:5:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('div#id h1')
Expected: "Your Account Has Been Created!"
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('div#id h1') with timeout 5000ms
  - waiting for locator('div#id h1')
    - waiting for "http://localhost/opencart/upload/index.php?route=account/account" navigation to finish...
    - navigated to "http://localhost/opencart/upload/index.php?route=account/account"
  - operation was aborted: Test ended.

```

```yaml
- navigation:
  - button "$ Currency ":
    - strong: $
    - text: Currency 
  - list:
    - listitem:
      - link "":
        - /url: http://localhost/opencart/upload/index.php?route=information/contact
      - text: "123456789"
    - listitem:
      - link " My Account":
        - /url: http://localhost/opencart/upload/index.php?route=account/account
    - listitem:
      - link " Wish List (0)":
        - /url: http://localhost/opencart/upload/index.php?route=account/wishlist
    - listitem:
      - link " Shopping Cart":
        - /url: http://localhost/opencart/upload/index.php?route=checkout/cart
    - listitem:
      - link " Checkout":
        - /url: http://localhost/opencart/upload/index.php?route=checkout/checkout
- banner:
  - link "Your Store":
    - /url: http://localhost/opencart/upload/index.php?route=common/home
    - img "Your Store"
  - textbox "Search"
  - button ""
  - button " 0 item(s) - $0.00"
- navigation:
  - list:
    - listitem:
      - link "Desktops":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=20
    - listitem:
      - link "Laptops & Notebooks":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=18
    - listitem:
      - link "Components":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=25
    - listitem:
      - link "Tablets":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=57
    - listitem:
      - link "Software":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=17
    - listitem:
      - link "Phones & PDAs":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=24
    - listitem:
      - link "Cameras":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=33
    - listitem:
      - link "MP3 Players":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=34
- list:
  - listitem:
    - link "":
      - /url: http://localhost/opencart/upload/index.php?route=common/home
  - listitem:
    - link "Account":
      - /url: http://localhost/opencart/upload/index.php?route=account/account
- heading "My Account" [level=2]
- list:
  - listitem:
    - link "Edit your account information":
      - /url: http://localhost/opencart/upload/index.php?route=account/edit
  - listitem:
    - link "Change your password":
      - /url: http://localhost/opencart/upload/index.php?route=account/password
  - listitem:
    - link "Modify your address book entries":
      - /url: http://localhost/opencart/upload/index.php?route=account/address
  - listitem:
    - link "Modify your wish list":
      - /url: http://localhost/opencart/upload/index.php?route=account/wishlist
- heading "My Orders" [level=2]
- list:
  - listitem:
    - link "View your order history":
      - /url: http://localhost/opencart/upload/index.php?route=account/order
  - listitem:
    - link "Downloads":
      - /url: http://localhost/opencart/upload/index.php?route=account/download
  - listitem:
    - link "Your Reward Points":
      - /url: http://localhost/opencart/upload/index.php?route=account/reward
  - listitem:
    - link "View your return requests":
      - /url: http://localhost/opencart/upload/index.php?route=account/return
  - listitem:
    - link "Your Transactions":
      - /url: http://localhost/opencart/upload/index.php?route=account/transaction
  - listitem:
    - link "Recurring payments":
      - /url: http://localhost/opencart/upload/index.php?route=account/recurring
- heading "My Affiliate Account" [level=2]
- list:
  - listitem:
    - link "Register for an affiliate account":
      - /url: http://localhost/opencart/upload/index.php?route=account/affiliate/add
- heading "Newsletter" [level=2]
- list:
  - listitem:
    - link "Subscribe / unsubscribe to newsletter":
      - /url: http://localhost/opencart/upload/index.php?route=account/newsletter
- complementary:
  - link "My Account":
    - /url: http://localhost/opencart/upload/index.php?route=account/account
  - link "Edit Account":
    - /url: http://localhost/opencart/upload/index.php?route=account/edit
  - link "Password":
    - /url: http://localhost/opencart/upload/index.php?route=account/password
  - link "Address Book":
    - /url: http://localhost/opencart/upload/index.php?route=account/address
  - link "Wish List":
    - /url: http://localhost/opencart/upload/index.php?route=account/wishlist
  - link "Order History":
    - /url: http://localhost/opencart/upload/index.php?route=account/order
  - link "Downloads":
    - /url: http://localhost/opencart/upload/index.php?route=account/download
  - link "Recurring payments":
    - /url: http://localhost/opencart/upload/index.php?route=account/recurring
  - link "Reward Points":
    - /url: http://localhost/opencart/upload/index.php?route=account/reward
  - link "Returns":
    - /url: http://localhost/opencart/upload/index.php?route=account/return
  - link "Transactions":
    - /url: http://localhost/opencart/upload/index.php?route=account/transaction
  - link "Newsletter":
    - /url: http://localhost/opencart/upload/index.php?route=account/newsletter
  - link "Logout":
    - /url: http://localhost/opencart/upload/index.php?route=account/logout
- contentinfo:
  - heading "Information" [level=5]
  - list:
    - listitem:
      - link "About Us":
        - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=4
    - listitem:
      - link "Delivery Information":
        - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=6
    - listitem:
      - link "Privacy Policy":
        - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=3
    - listitem:
      - link "Terms & Conditions":
        - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=5
  - heading "Customer Service" [level=5]
  - list:
    - listitem:
      - link "Contact Us":
        - /url: http://localhost/opencart/upload/index.php?route=information/contact
    - listitem:
      - link "Returns":
        - /url: http://localhost/opencart/upload/index.php?route=account/return/add
    - listitem:
      - link "Site Map":
        - /url: http://localhost/opencart/upload/index.php?route=information/sitemap
  - heading "Extras" [level=5]
  - list:
    - listitem:
      - link "Brands":
        - /url: http://localhost/opencart/upload/index.php?route=product/manufacturer
    - listitem:
      - link "Gift Certificates":
        - /url: http://localhost/opencart/upload/index.php?route=account/voucher
    - listitem:
      - link "Affiliate":
        - /url: http://localhost/opencart/upload/index.php?route=affiliate/login
    - listitem:
      - link "Specials":
        - /url: http://localhost/opencart/upload/index.php?route=product/special
  - heading "My Account" [level=5]
  - list:
    - listitem:
      - link "My Account":
        - /url: http://localhost/opencart/upload/index.php?route=account/account
    - listitem:
      - link "Order History":
        - /url: http://localhost/opencart/upload/index.php?route=account/order
    - listitem:
      - link "Wish List":
        - /url: http://localhost/opencart/upload/index.php?route=account/wishlist
    - listitem:
      - link "Newsletter":
        - /url: http://localhost/opencart/upload/index.php?route=account/newsletter
  - separator
  - paragraph:
    - text: Powered By
    - link "OpenCart":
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
  13 |         phone : "9876545678",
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
  25 |     await page.locator("#input-telephone").fill(customer.phone)
  26 |     await page.locator("#input-password").fill(customer.password)
  27 |     await page.locator("#input-confirm").fill(customer.password)
  28 |     await page.locator("input[name='agree']").check();
  29 |     await page.locator("//input[@value='Continue']").click();
  30 | 
  31 |     await page.pause();
> 32 |     expect(page.locator("div#id h1")).toHaveText("Your Account Has Been Created!")
     |                                       ^ Error: expect(locator).toHaveText(expected) failed
  33 |     await page.locator("//a[text()='Continue']").click();
  34 | })
```