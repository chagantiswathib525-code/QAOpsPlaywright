# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccessbilityTesting\Accessbility.spec.ts >> Scanning specific section
- Location: tests\AccessbilityTesting\Accessbility.spec.ts:24:5

# Error details

```
Error: page.evaluate: Execution context was destroyed, most likely because of a navigation
```

```
Error: page.goto: Test ended.
Call log:
  - navigating to "https://sdetqa.vercel.app/accessibility_test_app", waiting until "load"
  - operation was aborted: Test ended.

```

# Page snapshot

```yaml
- generic [active] [ref=f16e1]:
  - banner [ref=f16e2]:
    - generic [ref=f16e3]:
      - link "Accessibility Test Practice home" [ref=f16e4] [cursor=pointer]:
        - /url: "#"
        - generic [aria-hidden] [ref=f16e5]: 
        - text: a11y
        - generic [ref=f16e6]: practice
      - navigation "Main navigation" [ref=f16e7]:
        - list [ref=f16e8]:
          - listitem [ref=f16e9]:
            - link "Login" [ref=f16e10] [cursor=pointer]:
              - /url: "#section-login"
          - listitem [ref=f16e11]:
            - link "Register" [ref=f16e12] [cursor=pointer]:
              - /url: "#section-register"
          - listitem [ref=f16e13]:
            - link "Profile" [ref=f16e14] [cursor=pointer]:
              - /url: "#section-profile"
          - listitem [ref=f16e15]:
            - link "Ad" [ref=f16e16] [cursor=pointer]:
              - /url: "#section-ad"
          - listitem [ref=f16e17]:
            - generic "User avatar placeholder" [ref=f16e18]: JD
  - main [ref=f16e19]:
    - region "Dashboard summary" [ref=f16e20]:
      - generic [ref=f16e21]:
        - generic [ref=f16e22]:
          - generic [ref=f16e24]: 
          - generic [ref=f16e25]:
            - heading "Total Pages" [level=4] [ref=f16e26]
            - paragraph [ref=f16e27]: "12"
        - generic [ref=f16e28]:
          - generic [ref=f16e30]: 
          - generic [ref=f16e31]:
            - heading "Issues Found" [level=4] [ref=f16e32]
            - paragraph [ref=f16e33]: 9 · axe-core
        - generic [ref=f16e34]:
          - generic [ref=f16e36]: 
          - generic [ref=f16e37]:
            - heading "Compliant" [level=4] [ref=f16e38]
            - paragraph [ref=f16e39]: 73%
        - generic [ref=f16e40]:
          - generic [ref=f16e42]: 
          - generic [ref=f16e43]:
            - heading "Playwright" [level=4] [ref=f16e44]
            - paragraph [ref=f16e45]: v1.48 · ready
    - region [ref=f16e47]:
      - generic [ref=f16e48]:
        - heading "Login 4 issues" [level=2] [ref=f16e49]:
          - generic [aria-hidden] [ref=f16e50]: 
          - text: Login
          - generic [ref=f16e51]: 4 issues
        - generic [ref=f16e52]: violations
      - generic [ref=f16e53]:
        - generic [ref=f16e54]:
          - textbox "Enter your email address" [ref=f16e55]
          - generic [ref=f16e56]: We'll never share your email.
          - generic [ref=f16e57]:
            - generic [aria-hidden] [ref=f16e58]: 
            - text: This hint has low contrast.
          - text: no labellow contrast
        - generic [ref=f16e59]:
          - textbox "Enter your password" [ref=f16e60]
          - text: no label
        - generic [ref=f16e61]:
          - button "Sign In" [ref=f16e62] [cursor=pointer]:
            - generic [aria-hidden] [ref=f16e63]: 
            - text: Sign In
          - button [ref=f16e64] [cursor=pointer]:
            - generic [aria-hidden] [ref=f16e65]: "?"
          - generic [ref=f16e66]: Empty button — no accessible name
          - generic [ref=f16e67]: empty btn
        - generic [ref=f16e68]:
          - generic [aria-hidden] [ref=f16e69]: 
          - text: This div has
          - code [ref=f16e70]: aria-invalid="true"
          - text: (invalid on non-interactive element)
        - generic [ref=f16e71]:
          - link "Forgot password? (low contrast)" [ref=f16e72] [cursor=pointer]:
            - /url: "#"
          - text: low contrast
      - generic [ref=f16e73]:
        - strong [ref=f16e74]: "⛔ Violations:"
        - text: missing labels for email & password, empty button, duplicate ID, invalid ARIA, low contrast text.
    - generic [ref=f16e75]:
      - region [ref=f16e76]:
        - generic [ref=f16e77]:
          - heading "Register 5 issues" [level=2] [ref=f16e78]:
            - generic [aria-hidden] [ref=f16e79]: 
            - text: Register
            - generic [ref=f16e80]: 5 issues
          - generic [ref=f16e81]: violations
        - generic [ref=f16e82]:
          - generic [ref=f16e83]:
            - textbox "Full name" [ref=f16e84]
            - text: no label
          - generic [ref=f16e85]:
            - textbox "Choose a username" [ref=f16e86]
            - text: no label
          - generic [ref=f16e87]:
            - generic [ref=f16e88]: Email address
            - textbox "Email address" [ref=f16e89]:
              - /placeholder: you@example.com
          - generic [ref=f16e90]:
            - textbox "Create a password" [ref=f16e91]
            - text: no label
          - generic [ref=f16e92]:
            - button "Create Account" [ref=f16e93] [cursor=pointer]:
              - generic [aria-hidden] [ref=f16e94]: 
              - text: Create Account
            - button [ref=f16e95] [cursor=pointer]:
              - generic [aria-hidden] [ref=f16e96]: 
            - generic [ref=f16e97]: Icon button — no accessible name
            - generic [ref=f16e98]: empty btn
          - generic [ref=f16e99]:
            - generic [aria-hidden] [ref=f16e100]: 
            - text: This uses
            - code [ref=f16e101]: aria-labelledby="non-existent-id"
            - text: (invalid reference)
          - paragraph [ref=f16e102]: By registering you agree to our terms. (low contrast)
          - text: low contrast
        - generic [ref=f16e103]:
          - strong [ref=f16e104]: "⛔ Violations:"
          - text: missing labels (name, username, password), duplicate ID, empty icon button, invalid ARIA, low contrast.
      - region [ref=f16e105]:
        - generic [ref=f16e106]:
          - heading "Avatar Preview 1 issue" [level=2] [ref=f16e107]:
            - generic [aria-hidden] [ref=f16e108]: 
            - text: Avatar Preview
            - generic [ref=f16e109]: 1 issue
          - generic [ref=f16e110]: violations
        - generic [ref=f16e111]:
          - generic [ref=f16e113]:
            - paragraph [ref=f16e114]: Jane Doe
            - paragraph [ref=f16e115]: jane@example.com
          - paragraph [ref=f16e116]:
            - generic [aria-hidden] [ref=f16e117]: 
            - text: Verified member (low contrast)
          - link [ref=f16e118] [cursor=pointer]:
            - /url: "#"
          - generic [ref=f16e119]: Empty link — no accessible name
          - generic [ref=f16e120]: missing alt
          - generic [ref=f16e121]: low contrast
        - generic [ref=f16e122]:
          - strong [ref=f16e123]: "⛔ Violations:"
          - text: image missing
          - code [ref=f16e124]: alt
          - text: ", empty link, low contrast text."
    - region [ref=f16e126]:
      - generic [ref=f16e127]:
        - heading "User Profile 4 issues" [level=2] [ref=f16e128]:
          - generic [aria-hidden] [ref=f16e129]: 
          - text: User Profile
          - generic [ref=f16e130]: 4 issues
        - generic [ref=f16e131]: violations
      - generic [ref=f16e132]:
        - generic [ref=f16e134]:
          - heading "Alex Rivera" [level=3] [ref=f16e135]
          - paragraph [ref=f16e136]: Product Designer · alex.r@company.co
          - generic [ref=f16e137]:
            - generic [aria-hidden] [ref=f16e138]: 
            - text: "Last active: 2 hours ago (low contrast)"
          - text: low contrast
        - generic [ref=f16e139]: missing alt
      - generic [ref=f16e142]:
        - code [ref=f16e143]: aria-valuenow
        - text: on a div without
        - code [ref=f16e144]: role
        - text: (invalid)
      - generic [ref=f16e145]:
        - button "Edit Profile" [ref=f16e146] [cursor=pointer]:
          - generic [aria-hidden] [ref=f16e147]: 
          - text: Edit Profile
        - button [ref=f16e148] [cursor=pointer]:
          - generic [aria-hidden] [ref=f16e149]: 
        - generic [ref=f16e150]: Empty button — no accessible name
        - generic [ref=f16e151]: empty btn
      - generic [ref=f16e152]:
        - link "View activity log (low contrast)" [ref=f16e153] [cursor=pointer]:
          - /url: "#"
        - text: low contrast
      - generic [ref=f16e154]:
        - strong [ref=f16e155]: "⛔ Violations:"
        - text: image missing
        - code [ref=f16e156]: alt
        - text: ", duplicate ID, invalid ARIA ("
        - code [ref=f16e157]: aria-valuenow
        - text: ), empty button, low contrast text.
    - region "Advertisement" [ref=f16e158]:
      - complementary "Sponsored content" [ref=f16e159]:
        - generic [ref=f16e160]:
          - generic [ref=f16e162]: 
          - generic [ref=f16e163]:
            - strong [ref=f16e164]: ✨ Accessibility Pro
            - text: — Test your sites with axe-core & Playwright.
            - generic [ref=f16e165]:
              - text: Get 20% off with code
              - strong [ref=f16e166]: A11Y20
        - generic [ref=f16e167]: Sponsored
      - paragraph [ref=f16e168]:
        - generic [aria-hidden] [ref=f16e169]: 
        - text: This banner is
        - strong [ref=f16e170]: excluded
        - text: from accessibility scans (advertisement).
    - contentinfo [ref=f16e171]:
      - generic [ref=f16e172]:
        - text: © 2026
        - strong [ref=f16e173]: a11y Practice
        - text: · Built for Playwright Accessibility Testing (footer excluded from scans)
      - generic [ref=f16e174]:
        - link "Privacy" [ref=f16e175] [cursor=pointer]:
          - /url: "#"
        - link "Terms" [ref=f16e176] [cursor=pointer]:
          - /url: "#"
        - link "Docs" [ref=f16e177] [cursor=pointer]:
          - /url: "#"
        - link [ref=f16e178] [cursor=pointer]:
          - /url: "#"
    - region "Accessibility violation summary" [ref=f16e179]:
      - generic [ref=f16e180]:
        - heading "Violations Quick Reference" [level=3] [ref=f16e181]:
          - generic [aria-hidden] [ref=f16e182]: 
          - text: Violations Quick Reference
        - generic [ref=f16e183]:
          - generic [ref=f16e184]:
            - generic [ref=f16e185]: axe
            - code [ref=f16e186]: image-alt
            - text: — Avatar images missing alt
          - generic [ref=f16e187]:
            - generic [ref=f16e188]: axe
            - code [ref=f16e189]: label
            - text: — Login / Register missing labels
          - generic [ref=f16e190]:
            - generic [ref=f16e191]: axe
            - code [ref=f16e192]: button-name
            - text: — Empty & icon-only buttons
          - generic [ref=f16e193]:
            - generic [ref=f16e194]: axe
            - code [ref=f16e195]: link-name
            - text: — Empty link in profile
          - generic [ref=f16e196]:
            - generic [ref=f16e197]: axe
            - code [ref=f16e198]: color-contrast
            - text: — Low contrast text多处
          - generic [ref=f16e199]:
            - generic [ref=f16e200]: axe
            - code [ref=f16e201]: duplicate-id
            - text: — Duplicate ID attributes
          - generic [ref=f16e202]:
            - generic [ref=f16e203]: axe
            - code [ref=f16e204]: aria-valid-attr
            - text: — Invalid ARIA usage
          - generic [ref=f16e205]:
            - generic [ref=f16e206]: excluded
            - text: Ad banner & footer are excluded from scans
```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test"
  2  | import AxeBuilder from "@axe-core/playwright"
  3  | 
  4  | test("Accessibility Testing", async ({page}) =>{
  5  |     await page.goto("https://sdetqa.vercel.app/accessibility_test_app")
  6  |     const results = await new AxeBuilder({page}).analyze();
  7  |     //expect(results.violations).toEqual([])
  8  |     console.log(results.violations); //to print all violotions in webpage
  9  |     console.log(results.violations.length) // to get the no of violotions in webpage
  10 | 
  11 | for(let result of results.violations)
  12 | {
  13 |     console.log(result.id)
  14 |     console.log(result.impact)
  15 |     console.log(result.description)
  16 | }
  17 | 
  18 | console.log("*********")
  19 | 
  20 | console.log("scanning specific section")
  21 | 
  22 | })
  23 | 
  24 | test("Scanning specific section", async ({page}) =>{
  25 | 
> 26 |     page.goto("https://sdetqa.vercel.app/accessibility_test_app")
     |          ^ Error: page.goto: Test ended.
  27 | 
  28 |     const specific_page_results = await new AxeBuilder({page}).include("#section-login").analyze();
  29 |     console.log(specific_page_results.violations)
  30 |      console.log(specific_page_results.violations.length)
  31 | 
  32 | })
```