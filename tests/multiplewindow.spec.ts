import {test,expect} from '@playwright/test'
test("multiplewindow",async({browser})=>{
    let context1=await browser.newContext();
    let parentpage=await context1.newPage();
    await parentpage.goto("https://www.shoppersstack.com/products_page/70");
    let [childwindow]=await Promise.all([
parentpage.waitForEvent('popup'),
 parentpage.locator("button#compare").click()
    ])
    await parentpage.waitForTimeout(2000);
    let allwindow= context1.pages();
    console.log(allwindow.length);
    console.log(allwindow[0].url());
    console.log(allwindow[1].url());
console.log(allwindow[2].url());
    console.log(allwindow[3].url());
    for (const pw of allwindow)
    {
 let title=await pw.title();
if (title.includes("Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in"))
{
    await pw.setViewportSize({width:1500,height:750});
    let searchfield= pw.locator("input#twotabsearchtextbox");
    await searchfield.fill("dress");
    await pw.waitForTimeout(2000);
    await expect(searchfield).toHaveValue("dress");
    break;
}
    }
})