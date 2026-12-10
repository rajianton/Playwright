import {test,Locator} from '@playwright/test';
test("googlesearch",async({page})=>{


await page.goto("https://www.google.com/");

let textbox1:Locator= await page.locator("#ti6dpd");
await textbox1.fill("test");
await page.waitForTimeout(2000);
let googlesugg:string[]=await page.locator("//div[@role='option']").allInnerTexts();

console.log(googlesugg);

})