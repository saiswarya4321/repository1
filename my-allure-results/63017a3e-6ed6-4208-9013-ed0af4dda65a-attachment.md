# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\faker2.spec.js >> Testing in a website
- Location: tests\faker2.spec.js:3:1

# Error details

```
TypeError: _faker.faker.location.currentAddress is not a function
```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test"
  2  | import {faker} from "@faker-js/faker"
  3  | test('Testing in a website',async({page})=>{
  4  |     const name=faker.person.fullName();
  5  |     const email=faker.internet.email();
  6  |     const currentAddress=faker.location.streetAddress();
> 7  |     const permanentAddress=faker.location.currentAddress();
     |                                           ^ TypeError: _faker.faker.location.currentAddress is not a function
  8  | 
  9  |     console.log("name:",name)
  10 |     console.log("email:",email)
  11 |     console.log("current address:",currentAddress)
  12 |     console.log("Permanent address:",permanentAddress)
  13 |     await page.goto('https://demoqa.com/text-box');
  14 |     await page.fill("#userName",name);
  15 |     await page.fill("#userEmail",email);
  16 |     await page.fill("#currentAddress",currentAddress)
  17 |     await page.fill("#permanentAddress",permanentAddress)
  18 | 
  19 |     await page.locator("#submit").scrollIntoViewIfNeeded();
  20 |     await page.locator("#submit").click();
  21 |     const output= page.locator("#output")
  22 |     await expect(output.page.locator("#userName")).toContainText(name)
  23 |     await expect(output.page.locator("#userEmail")).toContainText(email)
  24 |     await expect(output.page.locator("#currentAddress")).toContainText(currentAddress)
  25 |     await expect(output.page.locator("#permanentAddress")).toContainText(permanentAddress)
  26 | })
```