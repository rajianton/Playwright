import {test,expect,Locator} from '@playwright/test'
test("negativeassertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await expect(page).not.toHaveURL("https://saucedemo.com/");
    await expect(page).not.toHaveTitle("Instagram");
    let urlofapp=page.url();
    expect (urlofapp).not.toContain("insta");
    expect (urlofapp).not.toMatch("instagram");
})

//soft assertion

test.only("softassertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
await expect.soft(page).toHaveURL("https://saucedemo.com/");
await expect.soft(page).toHaveTitle("Test");
let urloftest=page.url();
 expect.soft(urloftest).toContain("Insta");
 expect.soft(urloftest).not.toMatch(/insta/);
 console.log("execution completed")
})