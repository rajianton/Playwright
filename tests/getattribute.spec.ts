import {Locator, test} from '@playwright/test';
test("getattribute",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
let textfield:Locator=page.locator("input#small-searchterms");
console.log(await textfield.getAttribute("type"));
console.log(await textfield.getAttribute("class"));
console.log(await textfield.getAttribute("id"));
})

test.only("all", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
let alltext:Locator[]=await page.locator(".product-title").all();
for ( let a of  alltext)
{
console.log(await a.innerText());
}
})