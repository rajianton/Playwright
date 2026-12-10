# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: saucedemowithhookspom.spec.ts >> Saucedemo-test1
- Location: tests\saucedemowithhookspom.spec.ts:8:6

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//h2[text()=\'Thank you for your order!\']')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//h2[text()=\'Thank you for your order!\']') with timeout 5000ms
  - waiting for locator('//h2[text()=\'Thank you for your order!\']')
    - waiting for "https://www.saucedemo.com/" navigation to finish...
    - navigated to "https://www.saucedemo.com/"

```

```yaml
- banner:
  - button "Open Menu"
  - img "Open Menu"
  - text: Swag Labs
  - button "Cart, 1 items": "1"
  - text: "Checkout: Your Information"
- main:
  - form "Checkout information":
    - textbox "First Name"
    - textbox "Last Name"
    - textbox "Zip/Postal Code": RajiAntony560043
    - alert:
      - button "Dismiss error"
      - text: "Error: First Name is required"
    - button "Cancel"
    - button "Continue"
- contentinfo:
  - list:
    - listitem:
      - link "X":
        - /url: https://x.com/saucelabs
    - listitem:
      - link "Facebook":
        - /url: https://www.facebook.com/saucelabs
    - listitem:
      - link "LinkedIn":
        - /url: https://www.linkedin.com/company/sauce-labs/
  - text: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

```
Error: locator.click: Test ended.
Call log:
  - waiting for locator('//div[text()=\'Payment Information:\']')
    - waiting for "https://www.saucedemo.com/" navigation to finish...
    - navigated to "https://www.saucedemo.com/"

```

# Test source

```ts
  1  | import {Page,expect,Locator} from '@playwright/test'
  2  | class checkOut{
  3  |     page: Page;
  4  |     firstname:Locator;
  5  |     lastname:Locator;
  6  |     zipcode:Locator;
  7  |     continue:Locator;
  8  |     paymentconfirm:Locator;
  9  |     finish:Locator;
  10 |     constructor(page: Page)
  11 |     {
  12 |         this.page=page;
  13 |         this.firstname=page.getByTestId("firstName");
  14 |         this.lastname= page.getByTestId("lastName");
  15 |         this.zipcode=page.getByTestId("postalCode");
  16 |         this.continue=page.getByTestId("continue");
  17 |         this.paymentconfirm=page.locator("//div[text()='Payment Information:']");
  18 |         this.finish=page.getByTestId("finish");
  19 |     }
  20 |     async checkout(fname : string, lastname: string,zipcode :string)
  21 |     {
  22 | 
  23 |  this.firstname.fill(fname);
  24 |  this.lastname.fill(lastname)
  25 | this.zipcode.fill(zipcode);
  26 | this.continue.click();
> 27 | this.paymentconfirm.click();
     |                     ^ Error: locator.click: Test ended.
  28 | this.finish.click();
  29 |     
  30 |     }
  31 | }
  32 |    export default checkOut;
```