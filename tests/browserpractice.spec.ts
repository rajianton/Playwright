import {chromium, test} from '@playwright/test';
/*test("test1", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.waitForTimeout(2000);
})*/

test("browser fixture", async({browser})=>{
let context1=await browser.newContext();
let page1=await context1.newPage();
page1.goto("https://www.google.com/");
await page1.waitForTimeout(1000);
await page1.goto("https://demowebshop.tricentis.com/");
})
/*
test("context",async({context})=>{
let page2=await context.newPage();
await page2.goto("https://demowebshop.tricentis.com/");
await page2.waitForTimeout(2000);
await page2.goto("https://www.saucedemo.com/");
})

test ("chromium", async({})=>{
let browser=await chromium.launch();
let context3=await browser.newContext();
let page3=await context3.newPage();
await page3.goto("https://www.saucedemo.com/");
await page3.waitForTimeout(2000);
})*/