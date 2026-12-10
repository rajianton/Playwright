import {test,expect} from '@playwright/test'
import data from "../testdata/data.json"
test("singledata",async({page})=>{
    console.log(data.username);
    console.log(data.password);
    console.log(data.assertion);
await page.goto("https://www.saucedemo.com/");
let uname=data.username;
let pass=data.password;
let assert=data.assertion;
let login=await page.locator("input#user-name");
await login.click();
await expect(page).toHaveURL(assert);

    
})