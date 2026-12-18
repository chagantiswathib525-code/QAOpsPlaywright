# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: WindowsAndFileUploadDownload\TabNewPractice.spec.ts >> pratice new tab handling
- Location: tests\WindowsAndFileUploadDownload\TabNewPractice.spec.ts:4:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('a[href* =\'documents-request\']')
Expected: visible
Error: SyntaxError: Failed to execute 'querySelectorAll' on 'Document': 'a[href* ="documents-request"]' is not a valid selector.
    at query (<anonymous>:5817:41)
    at <anonymous>:5827:7
    at SelectorEvaluatorImpl._cached (<anonymous>:5604:20)
    at SelectorEvaluatorImpl._queryCSS (<anonymous>:5814:17)
    at SelectorEvaluatorImpl._querySimple (<anonymous>:5694:19)
    at <anonymous>:5642:29
    at SelectorEvaluatorImpl._cached (<anonymous>:5604:20)
    at SelectorEvaluatorImpl.query (<anonymous>:5635:19)
    at Object.query (<anonymous>:5849:44)
    at <anonymous>:5807:21

Call log:
  - Expect "toBeVisible" locator('a[href* =\'documents-request\']') with timeout 5000ms
  - waiting for locator('a[href* =\'documents-request\']')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - link "Free Access to InterviewQues/ResumeAssistance/Material" [ref=e3] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/documents-request
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e4] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - generic [ref=e5]:
    - heading [level=3] [ref=e6]
    - generic [ref=e14]:
      - generic [ref=e15]:
        - generic [ref=e16]: "Username:"
        - textbox "Username:" [ref=e17]
      - generic [ref=e18]:
        - generic [ref=e19]: "Password:"
        - textbox "Password:" [ref=e20]
      - generic [ref=e22]:
        - generic [ref=e23] [cursor=pointer]:
          - text: Admin
          - radio "Admin" [checked] [ref=e24]
        - generic [ref=e26] [cursor=pointer]:
          - text: User
          - radio "User" [ref=e27]
      - combobox [ref=e30]:
        - option "Student" [selected]
        - option "Teacher"
        - option "Consultant"
      - generic [ref=e31]:
        - generic [ref=e32]:
          - checkbox "I Agree to the terms and conditions" [ref=e34]
          - generic [ref=e35]:
            - text: I Agree to the
            - link "terms and conditions" [ref=e36] [cursor=pointer]:
              - /url: "#"
        - button "Sign In" [ref=e37] [cursor=pointer]
      - paragraph [ref=e39]:
        - text: (username is
        - generic [ref=e40]: rahulshettyacademy
        - text: and Password is
        - generic [ref=e41]: Learning@830$3mK2
        - text: )
```