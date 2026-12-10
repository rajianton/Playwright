import {test,expect} from '@playwright/test'
test("flipkartwindow",async({browser})=>{
let context1=await browser.newContext();
let parentpage=await context1.newPage();
await parentpage.goto("https://www.flipkart.com/");
await parentpage.locator()
await //img[@src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAxNSAxNSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMS4wNjMgMWwxMi4zIDEyLjQyNW0uMDYzLTEyLjM2MkwxIDEzLjM2MyIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBmaWxsPSJub25lIi8+PC9zdmc+']
await parentpage.locator("(//input[@class='nw1UBF v1zwn26'])[1]").fill("dress for women");
await parentpage.locator("(//span[text()='dress for women'])[1]").click();
await expect(parentpage).toHaveURL(/dress/);
let [childwindow1]=await Promise.all([
    context1.waitForEvent('page'),
parentpage.locator("//img[@src='https://rukminim2.flixcart.com/image/612/612/xif0q/dress/v/j/p/l-12435mn-metronaut-resized-original-imahkyyabumfmyyx.jpeg?q=70']").click()
])
await expect(childwindow1).toHaveURL(/fit-flare-brown-white-maxi-full-length-dress/);
await childwindow1.locator("//div[text()='M']").click();
})