

//page fixture
import {test} from '@playwright/test';
/*
test("Page fixture",async({page})=>{
await page.goto("https://facebook.com/");
await page.waitForTimeout(2000);
await page.goto("https://demowebshop.tricentis.com/");
await page.waitForTimeout(2000);
})

//Browser fixture


test("Browser fixture",async({browser})=>{
    let context1=await browser.newContext()
    let page1=await context1.newPage()
    await page1.goto("https://facebook.com/")
    let context2=await browser.newContext()
    let page2=await context2.newPage()
    await page2.goto("https://demowebshop.tricentis.com/")
    await page2.waitForTimeout(3000);
})
*/
//context fixture


test("context fixture",async({context})=>{
    let page1=await context.newPage();
    await page1.goto("https://facebook.com/");
let page2=await context.newPage();
await page2.goto("https://demowebshop.tricentis.com/");
let title:string=await page1.title();
let url1:string= page1.url();
console.log(title);
console.log(url1);

})

