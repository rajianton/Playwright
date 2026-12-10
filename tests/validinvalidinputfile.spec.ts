import {test,expect} from '@playwright/test'
import validinvalidtestdata from '../testdata/validinvalidtestdata.json'
 
/*for (const d of validinvalidtestdata.valid)
    {
test(`valid ${d.id}`, async({page})=>{

    let url=d.url
let uname=d.username;
let pass=d.password;
let asserturl=d.assertion;

await page.goto("https://www.saucedemo.com/");
await page.locator("input#user-name").fill(uname);
await page.locator("input#password").fill(pass);
await page.locator("input#login-button").click();
await expect(page).toHaveURL(asserturl);

})
    }
    */
   for (const f of validinvalidtestdata.invalid)
    {
test(`invalid ${f.id}`,async({page})=>{

    let url=f.url
let uname=f.username;
let pass=f.password;
let asserturl=f.assertion;

await page.goto("https://www.saucedemo.com/");
await page.locator("input#user-name").fill(uname);
await page.locator("input#password").fill(pass);
await page.locator("input#login-button").click();
await expect(page).toHaveURL(asserturl);

})
    }