import {test,expect} from '@playwright/test'
test("newtab", async({browser})=>{
    let context=await browser.newContext();
    let parentpage=await context.newPage();
    await parentpage.goto("https://testautomationpractice.blogspot.com/");

    let [childtab]=await Promise.all([
        context.waitForEvent('page'),
     parentpage.locator("//button[text()='New Tab']").click()
    ])
    await expect(childtab).toHaveURL("https://www.pavantestingtools.com/");
    console.log( childtab.url());
    console.log(await childtab.title());
})

test("new tab1",async({browser})=>{
let context1=await browser.newContext();
let parentpage=await context1.newPage();
await parentpage.goto("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1");
let [childtab]=await Promise.all([
    context1.waitForEvent('page'),
    parentpage.locator("(//button[text()='view more'])[1]").click()
    

])
await expect(childtab).toHaveURL("https://demoapps.qspiders.com/ui/browser/product/1");
await expect (childtab.locator("//h1[text()='Luxury Watch']")).toHaveText('Luxury Watch');


})

test.only("newwindow",async({browser})=>{
    let context=await browser.newContext();
    let parentpage=context.newPage();
    (await parentpage).goto("https://demoapps.qspiders.com/ui/browser?sublist=0");
    let [childwindow]= await Promise.all([
        (await parentpage).waitForEvent('popup'),
        (await parentpage).locator("//button[text()='view more']").first().click()
    ])
    await expect(childwindow).toHaveURL("https://demoapps.qspiders.com/ui/browser/product/1");
})