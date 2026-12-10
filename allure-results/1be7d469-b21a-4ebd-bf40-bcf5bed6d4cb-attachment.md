# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: saucedemoscreenshot.spec.ts >> saucedemoscreenshotbyconfig
- Location: tests\saucedemoscreenshot.spec.ts:9:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/inventory.html"
Received: "https://www.saucedemo.com/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en">…</html>
       - unexpected value "https://www.saucedemo.com/"

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username": standard_user
    - textbox "Password": secret
    - alert:
      - button "Dismiss error"
      - text: "Epic sadface: Username and password do not match any user in this service"
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | test("demowebshopscreenshot",async({page})=>{
  3  |     await page.goto("https://demowebshop.tricentis.com/");
  4  |     let timestamp=Date.now();
  5  |     await page.screenshot({path:`screenshot/demo`+timestamp+`.png`,fullPage:true})
  6  |     let logo= page.getByAltText("Tricentis Demo Web Shop");
  7  |     await page.screenshot({path:`screenshot/logo`+timestamp+`.png`});
  8  | })
  9  | test("saucedemoscreenshotbyconfig",async({page})=>{
  10 |     await page.goto("https://www.saucedemo.com/");
  11 |     await page.getByPlaceholder("Username").fill("standard_user");
  12 |     await page.getByPlaceholder("Password").fill("secret");
  13 |     await page.locator("input#login-button").click();
> 14 |     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  15 | })
```