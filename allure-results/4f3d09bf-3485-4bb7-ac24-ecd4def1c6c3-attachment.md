# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: BrowservsBrowserContextVsPage\BrowserContext.spec.ts >> browser scope
- Location: tests\BrowservsBrowserContextVsPage\BrowserContext.spec.ts:26:5

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://demowebshop.tricentis.com/", waiting until "load"

```

# Test source

```ts
  1  | import {test,expect, Locator} from "@playwright/test";
  2  | 
  3  | 
  4  | //limited scope, we can work on the single page only
  5  | test("page context", async ({page}) =>{
  6  | 
  7  |     await page.goto("https://demowebshop.tricentis.com/");
  8  |     await expect(page).toHaveTitle("Demo Web Shop");
  9  | 
  10 | })
  11 | 
  12 | //context scope is greater than page and less than browsers...we can create multiple tabs in same context(incognito window)
  13 | 
  14 | test("context scope", async({context}) =>{
  15 | 
  16 |       const page_1 =  await context.newPage();
  17 |       await page_1.goto("https://www.google.com");
  18 | 
  19 |       const page_2 = await context.newPage();
  20 |       await page_2.goto("https://demowebshop.tricentis.com/");
  21 | 
  22 |       page_1.waitForTimeout(3000);
  23 |       page_2.waitForTimeout(3000);
  24 | })
  25 | 
  26 | test("browser scope", async ({browser}) =>{
  27 |     const context_1 = await browser.newContext();
  28 |     const context_2 = await browser.newContext();
  29 | 
  30 |     const page_1 = await context_1.newPage();
> 31 |     await page_1.goto("https://demowebshop.tricentis.com/")
     |                  ^ Error: page.goto: Target page, context or browser has been closed
  32 | 
  33 |     const page_2 = await context_1.newPage();
  34 |     await page_2.goto("https://www.google.com/")
  35 | 
  36 |     const page_3 = await context_2.newPage();
  37 |     await page_3.goto("https://demowebshop.tricentis.com/")
  38 | 
  39 |     const page_4 = await context_2.newPage();
  40 |     await page_4.goto("https://www.google.com/")
  41 | 
  42 |     await page_1.waitForTimeout(3000);
  43 |     await page_2.waitForTimeout(3000);
  44 | 
  45 |     await page_3.waitForTimeout(3000);
  46 |     await page_4.waitForTimeout(3000);
  47 | 
  48 |     context_1.close();
  49 |     context_2.close();
  50 | 
  51 | })
```