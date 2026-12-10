# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: saucedemowithhookspom.spec.ts >> Saucedemo-test1
- Location: tests\saucedemowithhookspom.spec.ts:4:6

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByTestId('continue')

```

```
Error: locator.click: Target page, context or browser has been closed
```

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/inventory.html"
Received: ""

```

# Test source

```ts
  1  | import {Page,Locator,expect} from '@playwright/test'
  2  | class SauceDemoLoginPage
  3  | {
  4  |     page:Page;
  5  | username:Locator;
  6  | password:Locator;
  7  | submit:Locator;
  8  | addtocart:Locator;
  9  | cartbutton:Locator;
  10 | checkout:Locator;
  11 | firstname:Locator;
  12 | lastname:Locator;
  13 | zipcode:Locator;
  14 | continue:Locator;
  15 | paymentconfirm:Locator;
  16 | finish:Locator;
  17 | constructor(page:Page)
  18 | {
  19 |     this.page=page;
  20 | 
  21 |     this.username=page.getByPlaceholder("Username");
  22 |     this.password=page.getByPlaceholder("Password");
  23 |     this.submit=page.locator("input#login-button");
  24 | this.addtocart=page.getByTestId("add-to-cart-sauce-labs-backpack");
  25 | this.cartbutton=page.getByTestId("shopping-cart-link");
  26 | this.checkout=page.getByTestId("checkout");
  27 | this.firstname=page.getByTestId("firstName");
  28 | this.lastname=page.getByTestId("lastName");
  29 | this.zipcode=page.getByTestId("postalCode");
  30 | this.continue=page.getByTestId("continue");
  31 | this.paymentconfirm=page.locator("//div[text()='Payment Information:']");
  32 | this.finish=page.getByTestId("finish");
  33 | }
  34 | async inputdata(url:string,username:string, password: string,assertion:string)
  35 | {
  36 |     await this.page.goto(url);
  37 |     await this.username.fill(username);
  38 |     await this.password.fill(password);
  39 |     await this.submit.click();
> 40 |        await expect(this.page).toHaveURL(assertion);                                                                                                                                                                                                                                                                                                                                                                                    ;
     |                                ^ Error: expect(page).toHaveURL(expected) failed
  41 | }
  42 | }
  43 | export default SauceDemoLoginPage
```