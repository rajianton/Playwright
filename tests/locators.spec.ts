import {Locator, expect,test} from "@playwright/test";
test("register",async({page})=>{
await page.goto("https://demowebshop.tricentis.com");
const link:Locator= page.getByRole("link",{name:'Register'});
await link.isVisible();
link.click();
 
await expect( page).toHaveURL("https://demowebshop.tricentis.com/register");
await page.getByLabel("Female").check();
await page.getByLabel("First name").fill("Raji");
await page.getByLabel("Last name").fill("Antony");
await page.getByLabel("Email:").fill("rajian@abc.com");
await page.getByRole('textbox',{name:'Password:',exact:true}).fill("Test@123");
await page.getByRole('textbox',{name:'Confirm password:',exact:true}).fill("Test@123");

let regbutton:Locator= page.getByRole("button",{name:"Register"});
regbutton.click();


})

test("getbyPlaceHolder",async({page})=>{
   await page.goto("https://www.amazon.in/");
    await page.getByPlaceholder("Search Amazon.in").fill("mobile");
})
test.only("getByTitle",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com");
    await page.getByTitle("Show details for 14.1-inch Laptop").first().click();
await page.waitForTimeout(2000);
})


test("datatestid",async({page})=>{
    await page.goto("https://www.saucedemo.com");
    await page.getByTestId("username").fill("abcdefg");
    await page.getByTestId("password").fill("1234567!");
})

