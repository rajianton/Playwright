import {test,expect} from '@playwright/test'
import multipledata from '../testdata/multipledata.json'
 
for (const d of multipledata)
    {
test(`multifiledata ${d.id}`, async({page})=>{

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