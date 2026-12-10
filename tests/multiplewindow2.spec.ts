import {test,expect} from '@playwright/test'
test("multiplewindow",async({browser})=>{
    let context1=await browser.newContext();
    let parentpage=await context1.newPage();
    await parentpage.goto("https://testautomationpractice.blogspot.com/");
    let [childwindow]=await Promise.all([
        parentpage.waitForEvent('popup'),
parentpage.locator("button#PopUp").click()
    ])
let allwindow=context1.pages();
    for(let i=0;i<allwindow.length;i++)

    {
        console.log(allwindow[i].url());
    }

for (let cw of allwindow)

{
    let title=await cw.title();
    if (title.includes("Installation | Playwright"))
    {
        await expect(cw.locator("//h1[text()='Installation']")).toBeVisible();
    }
}
})