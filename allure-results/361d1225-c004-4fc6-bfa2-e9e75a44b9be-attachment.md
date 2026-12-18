# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccessbilityTesting\VisibilityTesting.spec.ts >> Visibility Testing
- Location: tests\AccessbilityTesting\VisibilityTesting.spec.ts:10:5

# Error details

```
Error: expect(Buffer).toMatchSnapshot(expected) failed

  Buffers differ

  Snapshot: homepage

```

# Page snapshot

```yaml
- generic [ref=f10e2]:
  - generic [ref=f10e3]:
    - generic [ref=f10e4]:
      - link [ref=f10e6] [cursor=pointer]:
        - /url: /
        - img "Tricentis Demo Web Shop" [ref=f10e7]
      - list [ref=f10e10]:
        - listitem [ref=f10e11]:
          - link "Register" [ref=f10e12] [cursor=pointer]:
            - /url: /register
        - listitem [ref=f10e13]:
          - link "Log in" [ref=f10e14] [cursor=pointer]:
            - /url: /login
        - listitem [ref=f10e15]:
          - link "Shopping cart (0)" [ref=f10e16] [cursor=pointer]:
            - /url: /cart
            - generic [ref=f10e17]: Shopping cart
            - generic [ref=f10e18]: (0)
        - listitem [ref=f10e19]:
          - link "Wishlist (0)" [ref=f10e20] [cursor=pointer]:
            - /url: /wishlist
            - generic [ref=f10e21]: Wishlist
            - generic [ref=f10e22]: (0)
      - generic [ref=f10e24]:
        - status [ref=f10e25]
        - textbox [ref=f10e26]: Search store
        - button "Search" [ref=f10e27] [cursor=pointer]
    - list [ref=f10e29]:
      - listitem [ref=f10e30]:
        - link "Books" [ref=f10e31] [cursor=pointer]:
          - /url: /books
      - listitem [ref=f10e32]:
        - link "Computers" [ref=f10e33] [cursor=pointer]:
          - /url: /computers
      - listitem [ref=f10e34]:
        - link "Electronics" [ref=f10e35] [cursor=pointer]:
          - /url: /electronics
      - listitem [ref=f10e36]:
        - link "Apparel & Shoes" [ref=f10e37] [cursor=pointer]:
          - /url: /apparel-shoes
      - listitem [ref=f10e38]:
        - link "Digital downloads" [ref=f10e39] [cursor=pointer]:
          - /url: /digital-downloads
      - listitem [ref=f10e40]:
        - link "Jewelry" [ref=f10e41] [cursor=pointer]:
          - /url: /jewelry
      - listitem [ref=f10e42]:
        - link "Gift Cards" [ref=f10e43] [cursor=pointer]:
          - /url: /gift-cards
    - generic:
      - generic [ref=f10e44]:
        - generic [ref=f10e45]:
          - strong [ref=f10e47]: Categories
          - list [ref=f10e49]:
            - listitem [ref=f10e50]:
              - link "Books" [ref=f10e51] [cursor=pointer]:
                - /url: /books
            - listitem [ref=f10e52]:
              - link "Computers" [ref=f10e53] [cursor=pointer]:
                - /url: /computers
            - listitem [ref=f10e54]:
              - link "Electronics" [ref=f10e55] [cursor=pointer]:
                - /url: /electronics
            - listitem [ref=f10e56]:
              - link "Apparel & Shoes" [ref=f10e57] [cursor=pointer]:
                - /url: /apparel-shoes
            - listitem [ref=f10e58]:
              - link "Digital downloads" [ref=f10e59] [cursor=pointer]:
                - /url: /digital-downloads
            - listitem [ref=f10e60]:
              - link "Jewelry" [ref=f10e61] [cursor=pointer]:
                - /url: /jewelry
            - listitem [ref=f10e62]:
              - link "Gift Cards" [ref=f10e63] [cursor=pointer]:
                - /url: /gift-cards
        - generic [ref=f10e64]:
          - strong [ref=f10e66]: Manufacturers
          - list [ref=f10e68]:
            - listitem [ref=f10e69]:
              - link "Tricentis" [ref=f10e70] [cursor=pointer]:
                - /url: /tricentis
        - generic [ref=f10e71]:
          - strong [ref=f10e73]: Popular tags
          - generic [ref=f10e74]:
            - list [ref=f10e76]:
              - listitem [ref=f10e77]:
                - link "apparel" [ref=f10e78] [cursor=pointer]:
                  - /url: /producttag/4/apparel
              - listitem [ref=f10e79]:
                - link "awesome" [ref=f10e80] [cursor=pointer]:
                  - /url: /producttag/8/awesome
              - listitem [ref=f10e81]:
                - link "book" [ref=f10e82] [cursor=pointer]:
                  - /url: /producttag/10/book
              - listitem [ref=f10e83]:
                - link "camera" [ref=f10e84] [cursor=pointer]:
                  - /url: /producttag/13/camera
              - listitem [ref=f10e85]:
                - link "cell" [ref=f10e86] [cursor=pointer]:
                  - /url: /producttag/12/cell
              - listitem [ref=f10e87]:
                - link "compact" [ref=f10e88] [cursor=pointer]:
                  - /url: /producttag/9/compact
              - listitem [ref=f10e89]:
                - link "computer" [ref=f10e90] [cursor=pointer]:
                  - /url: /producttag/6/computer
              - listitem [ref=f10e91]:
                - link "cool" [ref=f10e92] [cursor=pointer]:
                  - /url: /producttag/3/cool
              - listitem [ref=f10e93]:
                - link "digital" [ref=f10e94] [cursor=pointer]:
                  - /url: /producttag/16/digital
              - listitem [ref=f10e95]:
                - link "jeans" [ref=f10e96] [cursor=pointer]:
                  - /url: /producttag/14/jeans
              - listitem [ref=f10e97]:
                - link "jewelry" [ref=f10e98] [cursor=pointer]:
                  - /url: /producttag/11/jewelry
              - listitem [ref=f10e99]:
                - link "nice" [ref=f10e100] [cursor=pointer]:
                  - /url: /producttag/1/nice
              - listitem [ref=f10e101]:
                - link "shirt" [ref=f10e102] [cursor=pointer]:
                  - /url: /producttag/5/shirt
              - listitem [ref=f10e103]:
                - link "shoes" [ref=f10e104] [cursor=pointer]:
                  - /url: /producttag/7/shoes
              - listitem [ref=f10e105]:
                - link "TCP" [ref=f10e106] [cursor=pointer]:
                  - /url: /producttag/19/tcp
            - link "View all" [ref=f10e108] [cursor=pointer]:
              - /url: /producttag/all
      - generic [ref=f10e109]:
        - generic [ref=f10e110]:
          - strong [ref=f10e112]: Newsletter
          - generic [ref=f10e114]:
            - text: "Sign up for our newsletter:"
            - textbox [ref=f10e116]
            - button "Subscribe" [ref=f10e118] [cursor=pointer]
        - generic [ref=f10e119]:
          - strong [ref=f10e121]: Community poll
          - generic [ref=f10e123]:
            - strong [ref=f10e124]: Do you like nopCommerce?
            - list [ref=f10e125]:
              - listitem [ref=f10e126]:
                - radio "Excellent" [ref=f10e127]
                - text: Excellent
              - listitem [ref=f10e128]:
                - radio "Good" [ref=f10e129]
                - text: Good
              - listitem [ref=f10e130]:
                - radio "Poor" [ref=f10e131]
                - text: Poor
              - listitem [ref=f10e132]:
                - radio "Very bad" [ref=f10e133]
                - text: Very bad
            - button "Vote" [ref=f10e135] [cursor=pointer]
      - generic [ref=f10e138]:
        - generic [ref=f10e139]:
          - generic [ref=f10e140]:
            - link [ref=f10e141] [cursor=pointer]:
              - /url: https://www.tricentis.com/speed/
            - generic [ref=f10e143]: Speed | Tricentis
            - generic:
              - generic [ref=f10e144] [cursor=pointer]: Prev
              - generic [ref=f10e145] [cursor=pointer]: Next
          - generic [ref=f10e146]:
            - generic [ref=f10e147] [cursor=pointer]: "1"
            - generic [ref=f10e148] [cursor=pointer]: "2"
        - generic [ref=f10e149]:
          - heading "Welcome to our store" [level=2] [ref=f10e151]
          - generic [ref=f10e152]:
            - paragraph [ref=f10e153]: Welcome to the new Tricentis store!
            - paragraph [ref=f10e154]: Feel free to shop around and explore everything.
        - generic [ref=f10e155]:
          - strong [ref=f10e157]: Featured products
          - generic [ref=f10e159]:
            - link [ref=f10e161] [cursor=pointer]:
              - /url: /25-virtual-gift-card
              - img "Picture of $25 Virtual Gift Card" [ref=f10e162]
            - generic [ref=f10e163]:
              - heading [level=2] [ref=f10e164]:
                - link "$25 Virtual Gift Card" [ref=f10e165] [cursor=pointer]:
                  - /url: /25-virtual-gift-card
              - generic "945 review(s)" [ref=f10e166]
              - generic [ref=f10e169]:
                - generic [ref=f10e170]: "25.00"
                - button "Add to cart" [ref=f10e173] [cursor=pointer]
          - generic [ref=f10e175]:
            - link [ref=f10e177] [cursor=pointer]:
              - /url: /141-inch-laptop
              - img "Picture of 14.1-inch Laptop" [ref=f10e178]
            - generic [ref=f10e179]:
              - heading [level=2] [ref=f10e180]:
                - link "14.1-inch Laptop" [ref=f10e181] [cursor=pointer]:
                  - /url: /141-inch-laptop
              - generic "2238 review(s)" [ref=f10e182]
              - generic [ref=f10e185]:
                - generic [ref=f10e186]: "1590.00"
                - button "Add to cart" [ref=f10e189] [cursor=pointer]
          - generic [ref=f10e191]:
            - link [ref=f10e193] [cursor=pointer]:
              - /url: /build-your-cheap-own-computer
              - img "Picture of Build your own cheap computer" [ref=f10e194]
            - generic [ref=f10e195]:
              - heading [level=2] [ref=f10e196]:
                - link "Build your own cheap computer" [ref=f10e197] [cursor=pointer]:
                  - /url: /build-your-cheap-own-computer
              - generic "983 review(s)" [ref=f10e198]
              - generic [ref=f10e201]:
                - generic [ref=f10e202]: "800.00"
                - button "Add to cart" [ref=f10e205] [cursor=pointer]
          - generic [ref=f10e207]:
            - link [ref=f10e209] [cursor=pointer]:
              - /url: /build-your-own-computer
              - img "Picture of Build your own computer" [ref=f10e210]
            - generic [ref=f10e211]:
              - heading [level=2] [ref=f10e212]:
                - link "Build your own computer" [ref=f10e213] [cursor=pointer]:
                  - /url: /build-your-own-computer
              - generic "503 review(s)" [ref=f10e214]
              - generic [ref=f10e217]:
                - generic [ref=f10e218]: "1200.00"
                - button "Add to cart" [ref=f10e221] [cursor=pointer]
          - generic [ref=f10e223]:
            - link [ref=f10e225] [cursor=pointer]:
              - /url: /build-your-own-expensive-computer-2
              - img "Picture of Build your own expensive computer" [ref=f10e226]
            - generic [ref=f10e227]:
              - heading [level=2] [ref=f10e228]:
                - link "Build your own expensive computer" [ref=f10e229] [cursor=pointer]:
                  - /url: /build-your-own-expensive-computer-2
              - generic "530 review(s)" [ref=f10e230]
              - generic [ref=f10e233]:
                - generic [ref=f10e234]: "1800.00"
                - button "Add to cart" [ref=f10e237] [cursor=pointer]
          - generic [ref=f10e239]:
            - link [ref=f10e241] [cursor=pointer]:
              - /url: /simple-computer
              - img "Picture of Simple Computer" [ref=f10e242]
            - generic [ref=f10e243]:
              - heading [level=2] [ref=f10e244]:
                - link "Simple Computer" [ref=f10e245] [cursor=pointer]:
                  - /url: /simple-computer
              - generic "418 review(s)" [ref=f10e246]
              - generic [ref=f10e249]:
                - generic [ref=f10e250]: "800.00"
                - button "Add to cart" [ref=f10e253] [cursor=pointer]
  - generic [ref=f10e254]:
    - generic [ref=f10e255]:
      - generic [ref=f10e256]:
        - heading "Information" [level=3] [ref=f10e257]
        - list [ref=f10e258]:
          - listitem [ref=f10e259]:
            - link "Sitemap" [ref=f10e260] [cursor=pointer]:
              - /url: /sitemap
          - listitem [ref=f10e261]:
            - link "Shipping & Returns" [ref=f10e262] [cursor=pointer]:
              - /url: /shipping-returns
          - listitem [ref=f10e263]:
            - link "Privacy Notice" [ref=f10e264] [cursor=pointer]:
              - /url: /privacy-policy
          - listitem [ref=f10e265]:
            - link "Conditions of Use" [ref=f10e266] [cursor=pointer]:
              - /url: /conditions-of-use
          - listitem [ref=f10e267]:
            - link "About us" [ref=f10e268] [cursor=pointer]:
              - /url: /about-us
          - listitem [ref=f10e269]:
            - link "Contact us" [ref=f10e270] [cursor=pointer]:
              - /url: /contactus
      - generic [ref=f10e271]:
        - heading "Customer service" [level=3] [ref=f10e272]
        - list [ref=f10e273]:
          - listitem [ref=f10e274]:
            - link "Search" [ref=f10e275] [cursor=pointer]:
              - /url: /search
          - listitem [ref=f10e276]:
            - link "News" [ref=f10e277] [cursor=pointer]:
              - /url: /news
          - listitem [ref=f10e278]:
            - link "Blog" [ref=f10e279] [cursor=pointer]:
              - /url: /blog
          - listitem [ref=f10e280]:
            - link "Recently viewed products" [ref=f10e281] [cursor=pointer]:
              - /url: /recentlyviewedproducts
          - listitem [ref=f10e282]:
            - link "Compare products list" [ref=f10e283] [cursor=pointer]:
              - /url: /compareproducts
          - listitem [ref=f10e284]:
            - link "New products" [ref=f10e285] [cursor=pointer]:
              - /url: /newproducts
      - generic [ref=f10e286]:
        - heading "My account" [level=3] [ref=f10e287]
        - list [ref=f10e288]:
          - listitem [ref=f10e289]:
            - link "My account" [ref=f10e290] [cursor=pointer]:
              - /url: /customer/info
          - listitem [ref=f10e291]:
            - link "Orders" [ref=f10e292] [cursor=pointer]:
              - /url: /customer/orders
          - listitem [ref=f10e293]:
            - link "Addresses" [ref=f10e294] [cursor=pointer]:
              - /url: /customer/addresses
          - listitem [ref=f10e295]:
            - link "Shopping cart" [ref=f10e296] [cursor=pointer]:
              - /url: /cart
          - listitem [ref=f10e297]:
            - link "Wishlist" [ref=f10e298] [cursor=pointer]:
              - /url: /wishlist
      - generic [ref=f10e299]:
        - heading "Follow us" [level=3] [ref=f10e300]
        - list [ref=f10e301]:
          - listitem [ref=f10e302]:
            - link "Facebook" [ref=f10e303] [cursor=pointer]:
              - /url: http://www.facebook.com/nopCommerce
          - listitem [ref=f10e304]:
            - link "Twitter" [ref=f10e305] [cursor=pointer]:
              - /url: https://twitter.com/nopCommerce
          - listitem [ref=f10e306]:
            - link "RSS" [ref=f10e307] [cursor=pointer]:
              - /url: /news/rss/1
          - listitem [ref=f10e308]:
            - link "YouTube" [ref=f10e309] [cursor=pointer]:
              - /url: http://www.youtube.com/user/nopCommerce
          - listitem [ref=f10e310]:
            - link "Google+" [ref=f10e311] [cursor=pointer]:
              - /url: https://plus.google.com/+nopcommerce
    - generic [ref=f10e312]:
      - text: Powered by
      - link "nopCommerce" [ref=f10e313] [cursor=pointer]:
        - /url: http://www.nopcommerce.com/
    - generic [ref=f10e314]: Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.
```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test"
  2  | 
  3  | 
  4  | /*
  5  | step - 1: capture the snapshot and save in folder but script will fail in first run
  6  | step 2, 3, 4 run again to match with the scnreenshot captured
  7  | 
  8  | */
  9  | 
  10 | test("Visibility Testing", async ({page}) =>{
  11 |         await page.goto("https://demowebshop.tricentis.com/");
  12 | 
  13 |         // it will validate the screenshot which we are taking with the snapshot which playwright takes using TMatchSnapshot method
> 14 |         expect(await page.screenshot()).toMatchSnapshot("homepage");
     |                                         ^ Error: expect(Buffer).toMatchSnapshot(expected) failed
  15 | 
  16 | 
  17 | 
  18 | //snap shot for specific element
  19 |  const logo = await page.locator("[alt ='Tricentis Demo Web Shop']")
  20 |  expect(await logo.screenshot()).toMatchSnapshot("logo.png");
  21 | })
  22 | 
  23 | 
```