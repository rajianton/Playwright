import {test,expect} from '@playwright/test'
test("authenticationpopup",async({browser})=>{
let context1=await browser.newContext({
    httpCredentials:{
        username:"admin",
        password:"admin"
    }
})
let page=await context1.newPage();
await page.goto("https://the-internet.herokuapp.com/basic_auth");
  await expect(page.locator("//p")).toContainText("Congratulations! You must have the proper credentials.");

  
})

