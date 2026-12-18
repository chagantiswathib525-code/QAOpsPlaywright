# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APIAutomation\WebAPIPart1.spec.ts >> api
- Location: tests\APIAutomation\WebAPIPart1.spec.ts:5:5

# Error details

```
SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
```

# Test source

```ts
  1  | import {test, expect, request} from "@playwright/test"
  2  | 
  3  | const data_Payload = {userEmail:"anshika@gmail.com",userPassword:"Iamking@001"};
  4  | 
  5  | test("api", async ()=>{
  6  | 
  7  |     const api_instance = await request.newContext();
  8  |     const response = await api_instance.post("https://rahulshettyacademy.com/client/#/auth/login",
  9  |         {
  10 |            data : data_Payload
  11 |         });
  12 |     
  13 |      expect(await response.ok()).toBeTruthy();
> 14 |      const loginresponse = await response.json();
     |                            ^ SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
  15 |      console.log(loginresponse);
  16 | 
  17 | })
  18 | 
```