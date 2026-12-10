import {Locator, test} from '@playwright/test';
test("isvisible",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
await page.locator("#user-name").fill("standard_user");
await page.locator("#password").fill("sauce_demo");
let login= page.locator("#login-button");
await login.isVisible();
await page.waitForTimeout(2000);

})
test("isenabled",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
await page.locator("#user-name").fill("standard_user");
await page.locator("#password").fill("sauce_demo");
let login= page.locator("#login-button");
await login.isEnabled();
await page.waitForTimeout(2000);
})

test("isdisabled",async({page})=>{
    await page.goto("https://www.instagram.com/");
await page.locator("[name='email']").fill("abc");
await page.locator("[name='pass']").fill("1234");
let login= page.locator("[aria-label='Log in']");
await page.waitForTimeout(2000);
await login.isDisabled();
await page.waitForTimeout(2000);
})

    test("checkuncheck",async({page})=>{
        await page.goto("https://testautomationpractice.blogspot.com/");
        await page.waitForTimeout(2000);
        await  page.locator("#female").check();
        await page.waitForTimeout(2000);
        await page.locator("#sunday").check();
        await page.waitForTimeout(2000);
        await page.locator("#monday").check();
        await page.waitForTimeout(2000);
        await page.locator("#thursday").check();
        await page.locator("#sunday").uncheck();
        await page.waitForTimeout(2000);
        await page.locator("#monday").uncheck();
        await page.waitForTimeout(2000);
        await page.locator("#thursday").uncheck();
        
})

test.only("selectalldays",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(2000);
    let days:Locator= page.locator("//input[@class='form-check-input'][@type='checkbox']");
let daycount:number=await days.count();

for(let i=0;i<daycount;i++)
{
days.nth(i).check();
await page.waitForTimeout(500);
}


console.log(daycount);

let monday:Locator= page.locator("//input[@class='form-check-input'][@type='checkbox'][@value='monday']");
if (await monday.isChecked())
{
    await monday.uncheck();
    await page.waitForTimeout(1000);
}

let thursday:Locator= page.locator("//input[@class='form-check-input'][@type='checkbox'][@value='thursday']");
if (await thursday.isChecked())
{
    await thursday.uncheck();
    await page.waitForTimeout(1000);
}

   






})