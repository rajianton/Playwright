import {chromium, test} from '@playwright/test'
/*test("browsercontrol",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let size=page.viewportSize();
    console.log(size);
    await page.setViewportSize({width:500,height:500});
    let size1=page.viewportSize();
    console.log(size1);
    await page.waitForTimeout(2000);
    let title1:string=await page.title();
    let url:string=page.url();
    console.log(title1);
    console.log(url);

})*/

test("context cookie",async({browser})=>{
let context1=await browser.newContext();
let page1=await context1.newPage();
await page1.goto("https://demowebshop.tricentis.com/");
await page1.goto("https://google.com");
console.log(await context1.cookies());
})
/*
test("chromium",async ()=>{
    let browser=await chromium.launch();
let context2=await browser.newContext();
let page2=await context2.newPage();
await page2.goto("https://google.com");

await page2.screenshot({path:"tests/screenshot.png"});
})
//screenshot
*/
