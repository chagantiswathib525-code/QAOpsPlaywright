# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: BrowservsBrowserContextVsPage\036_demo_emulation.spec.ts >> Emulator test on iPhone15
- Location: tests\BrowservsBrowserContextVsPage\036_demo_emulation.spec.ts:4:5

# Error details

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import { test, devices } from '@playwright/test';
  2  | 
  3  | // Create our own Emulator
  4  | test("Emulator test on iPhone15", async({browser})=>{
  5  | 
  6  |     //  Simulate maximize the page: set large viewport size
  7  |     const context=await browser.newContext( {...devices['iPhone 15']} )
  8  | 
  9  |     const page=await context.newPage()
  10 |     await page.goto('https://www.google.com/');
> 11 |     await page.waitForTimeout(10000);
     |                ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  12 | 
  13 | })
  14 | 
  15 | 
  16 | // We are using Emulator setup from playwright.config.ts file.
  17 | /*
  18 | {
  19 |       name: 'Mobile Safari',
  20 |       use: { ...devices['iPhone 15'] },
  21 |     }
  22 | */
  23 | test("Emulator test on iPhone15 from config file", async({page})=>{
  24 | 
  25 |     await page.goto('https://www.google.com/');
  26 |     await page.waitForTimeout(10000);
  27 | 
  28 | })
```