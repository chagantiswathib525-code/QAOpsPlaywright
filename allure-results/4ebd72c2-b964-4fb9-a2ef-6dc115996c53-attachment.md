# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: RahulShettyE2E\Assignment1.spec.ts >> Create a new event
- Location: tests\RahulShettyE2E\Assignment1.spec.ts:39:5

# Error details

```
Error: locator.fill: Unexpected token "&" while parsing css selector "#event-date-&-time". Did you mean to CSS.escape it?
Call log:
  - waiting for #event-date-&-time

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: /
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]
        - generic [ref=e19]:
          - generic "chswathia409@gmail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e26]:
        - heading "Discover & Book Amazing Events" [level=1] [ref=e27]: Discover & BookAmazing Events
        - paragraph [ref=e28]: From tech conferences to live concerts, sports events to cultural festivals — find experiences that inspire you.
        - generic [ref=e29]:
          - link "Browse Events →" [ref=e30] [cursor=pointer]:
            - /url: /events
          - link [ref=e32] [cursor=pointer]:
            - /url: /bookings
            - button "My Bookings" [ref=e33]
      - generic [ref=e34]:
        - generic [ref=e35]:
          - generic [ref=e36]:
            - heading "Featured Events" [level=2] [ref=e37]
            - paragraph [ref=e38]: Hand-picked upcoming events just for you
          - link "View all →" [ref=e39] [cursor=pointer]:
            - /url: /events
        - generic [ref=e40]:
          - article [ref=e41]:
            - generic [ref=e42]:
              - img "Dilli Diwali Mela" [ref=e43]
              - generic [ref=e44]: Festival
              - generic [ref=e46]: Featured
            - generic [ref=e47]:
              - link [ref=e48] [cursor=pointer]:
                - /url: /events/285
                - heading "Dilli Diwali Mela" [level=3] [ref=e49]
              - generic [ref=e50]:
                - generic [ref=e51]: Tue, 20 Oct
                - generic [ref=e55]: Pragati Maidan Exhibition Grounds, Delhi
              - generic [ref=e59]:
                - generic [ref=e60]:
                  - paragraph [ref=e61]: $300
                  - generic [ref=e62]: 8 seats left!
                - link "Book Now" [ref=e63] [cursor=pointer]:
                  - /url: /events/285
          - article [ref=e64]:
            - generic [ref=e65]:
              - img "Hollywood Monsoon Night — Los Angeles" [ref=e66]
              - generic [ref=e67]: Concert
              - generic [ref=e69]: Featured
            - generic [ref=e70]:
              - link [ref=e71] [cursor=pointer]:
                - /url: /events/284
                - heading "Hollywood Monsoon Night — Los Angeles" [level=3] [ref=e72]
              - generic [ref=e73]:
                - generic [ref=e74]: Sun, 12 Jul
                - generic [ref=e78]: Dome, NSCI SVP Stadium, Worli, Los Angeles
              - generic [ref=e82]:
                - generic [ref=e83]:
                  - paragraph [ref=e84]: $2,500
                  - generic [ref=e85]: 1303 seats available
                - link "Book Now" [ref=e86] [cursor=pointer]:
                  - /url: /events/284
          - article [ref=e87]:
            - generic [ref=e88]:
              - img "World Tech Summit" [ref=e89]
              - generic [ref=e90]: Conference
              - generic [ref=e92]: Featured
            - generic [ref=e93]:
              - link [ref=e94] [cursor=pointer]:
                - /url: /events/283
                - heading "World Tech Summit" [level=3] [ref=e95]
              - generic [ref=e96]:
                - generic [ref=e97]: Sat, 18 Apr
                - generic [ref=e101]: Hyderabad, Hitech city, Hyderabad
              - generic [ref=e105]:
                - generic [ref=e106]:
                  - paragraph [ref=e107]: $1,500
                  - generic [ref=e108]: 8 seats left!
                - link "Book Now" [ref=e109] [cursor=pointer]:
                  - /url: /events/283
          - article [ref=e110]:
            - generic [ref=e111]: Conference
            - generic [ref=e117]:
              - link [ref=e118] [cursor=pointer]:
                - /url: /events/87231
                - heading "qwf" [level=3] [ref=e119]
              - generic [ref=e120]:
                - generic [ref=e121]: Sat, 26 Dec
                - generic [ref=e125]: df, asdfg
              - generic [ref=e129]:
                - generic [ref=e130]:
                  - paragraph [ref=e131]: $122
                  - generic [ref=e132]: 12 seats available
                - link "Book Now" [ref=e133] [cursor=pointer]:
                  - /url: /events/87231
          - article [ref=e134]:
            - generic [ref=e135]: Conference
            - generic [ref=e141]:
              - link [ref=e142] [cursor=pointer]:
                - /url: /events/87230
                - heading "wef" [level=3] [ref=e143]
              - generic [ref=e144]:
                - generic [ref=e145]: Sun, 6 Dec
                - generic [ref=e149]: asd, sdf
              - generic [ref=e153]:
                - generic [ref=e154]:
                  - paragraph [ref=e155]: $12
                  - generic [ref=e156]: 1 seat left!
                - link "Book Now" [ref=e157] [cursor=pointer]:
                  - /url: /events/87230
          - article [ref=e158]:
            - generic [ref=e159]: Conference
            - generic [ref=e165]:
              - link [ref=e166] [cursor=pointer]:
                - /url: /events/87229
                - heading "adf" [level=3] [ref=e167]
              - generic [ref=e168]:
                - generic [ref=e169]: Fri, 1 Jan
                - generic [ref=e173]: asd, asdf
              - generic [ref=e177]:
                - generic [ref=e178]:
                  - paragraph [ref=e179]: $0
                  - generic [ref=e180]: 234 seats available
                - link "Book Now" [ref=e181] [cursor=pointer]:
                  - /url: /events/87229
      - generic [ref=e183]:
        - heading "Ready to experience something new?" [level=2] [ref=e184]
        - paragraph [ref=e185]: Browse thousands of events across India. Book tickets in seconds.
        - link [ref=e186] [cursor=pointer]:
          - /url: /events
          - button "Explore All Events" [ref=e187]
  - contentinfo [ref=e188]:
    - generic [ref=e189]:
      - generic [ref=e190]:
        - generic [ref=e191]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e192]
          - paragraph [ref=e193]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e194]:
          - heading "Popular Courses" [level=3] [ref=e195]
          - list [ref=e196]:
            - listitem [ref=e197]:
              - link "Selenium WebDriver with Java" [ref=e198] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e199]:
              - link "Playwright with JavaScript" [ref=e200] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e201]:
              - link "RestAssured API Testing" [ref=e202] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e203]:
              - link "Cypress End-to-End Testing" [ref=e204] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e205]:
              - link "Appium Mobile Testing" [ref=e206] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=e207]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e208]
          - paragraph [ref=e209]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e210] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=e211]:
          - heading "EventHub Practice App" [level=3] [ref=e212]
          - list [ref=e213]:
            - listitem [ref=e214]:
              - link "Browse Events" [ref=e215] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e216]:
              - link "My Bookings" [ref=e217] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e218]:
              - link "Manage Events" [ref=e219] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e220]:
              - link "API Documentation" [ref=e221] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e222]:
        - paragraph [ref=e223]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e224]:
          - link "rahulshettyacademy.com →" [ref=e225] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=e226] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=e227]
```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test"
  2  | 
  3  | let username = "chswathia409@gmail.com";
  4  | let password = "Test@123";
  5  | let webstorage:any;
  6  | 
  7  | /*test.beforeAll("Register", async ({browser}) =>{
  8  | 
  9  |     const context = await browser.newContext();
  10 |     const page = await context.newPage();
  11 |     await page.goto("https://eventhub.rahulshettyacademy.com/register")
  12 |     await page.locator("#register-email").fill("chswathia409@gmail.com");
  13 |     await page.locator("#register-password").fill("Test@123");
  14 |     await page.getByPlaceholder("Repeat your password").fill("Test@123")
  15 |     username = await page.locator("#register-email").inputValue();
  16 |     password = await page.locator("#register-password").inputValue();
  17 |     console.log(username)
  18 |     console.log(password)
  19 |     await page.locator("#register-btn").click();
  20 | 
  21 | }) */
  22 | 
  23 | test.beforeEach("login", async ({browser}) =>{
  24 | 
  25 |     const context = await browser.newContext();
  26 |     const page = await context.newPage();
  27 |     await page.goto("https://eventhub.rahulshettyacademy.com/login");
  28 |     await page.locator("#email").fill(username);
  29 |     await page.locator("#password").fill(password);
  30 |     await page.locator("#login-btn").click();
  31 |     await page.waitForLoadState('networkidle')
  32 |     await context.storageState({path : "assignment.json"})
  33 |     webstorage = await browser.newContext({storageState:"assignment.json"});
  34 |     await expect(page.locator('//span[text()="Browse Events →"]')).toBeVisible({timeout:5000});
  35 |    
  36 | 
  37 | })
  38 | 
  39 | test("Create a new event", async() =>{
  40 | 
  41 |     const date_d = Date.now();
  42 |     const eventname = `Test Event ${date_d}`;
  43 |     const page = await webstorage.newPage();
  44 |     await page.goto("https://eventhub.rahulshettyacademy.com/")
  45 |     await page.waitForLoadState('domcontentloaded')
  46 |     await page.getByRole('button', {name : "Admin"}).click();
  47 |     await page.locator("//a[text() = 'Manage Events']").first().click();
  48 |     await page.locator("#event-title-input").fill(eventname)
  49 |     await page.locator("#category").selectOption("Concert")
  50 |     await page.locator("#city").fill("Bangalore");
  51 |     await page.locator("#venue").fill("Forum Mall");
> 52 |     await page.locator("#event-date-&-time").fill("01-01-2027 00:00");
     |                                              ^ Error: locator.fill: Unexpected token "&" while parsing css selector "#event-date-&-time". Did you mean to CSS.escape it?
  53 |     await page.locator("price-($)").fill("100");
  54 |     await page.getByLabel("Total Seats").fill("50")
  55 |     await page.locator("#add-event-btn").click();
  56 |     await expect(page.getByText('Event created!')).toBeVisible();
  57 | })
```