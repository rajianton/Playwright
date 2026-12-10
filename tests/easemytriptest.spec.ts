import {test,Locator} from '@playwright/test'
test("book ticket",async({page})=>{
await page.goto("https://www.easemytrip.com/");
await page.locator("button.btn-ic").click();
let calender:Locator= page.locator("(//img[@class='cl_icon'])[1]");
await calender.click();

let month:Locator= page.locator("//div[@class='month-labels'] ");

let monthvalue=await month.textContent();
let nextbutton:Locator= page.locator("button#Nxtbtn");
await nextbutton.waitFor({state:'attached'});

while( !monthvalue?.includes("March 2027"))
{
    console.log(monthvalue);
    await nextbutton.click();
    monthvalue=await month.textContent();

}
    
    await page.locator("(//span[text()='3'])[1]").click();
   



    
})
