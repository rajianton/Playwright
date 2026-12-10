import {test,Locator} from '@playwright/test';
test("webcontrols",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
await page.locator("input#small-searchterms").fill("mobile");
await page.waitForTimeout(2000);
await page.locator("input#small-searchterms").fill("hello");
await page.waitForTimeout(2000);

})
test("type",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/");
await page.locator("input#small-searchterms").type("mobile");
await page.waitForTimeout(2000) ;
await page.locator("input#small-searchterms").type("hello");
await page.waitForTimeout(2000);
})

test("clear",async({page})=>{
     await page.goto("https://demowebshop.tricentis.com/");
await page.locator("input#small-searchterms").type("mobile");
await page.waitForTimeout(2000) ;
await page.locator("input#small-searchterms").clear();
await page.waitForTimeout(2000);
})

test.only("innertext",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let alltext:Locator= page.locator(".product-title");
    let inntext=await alltext.nth(1).innerText();
console.log(inntext);
    /*let count=await alltext.count();
    for(let i=0;i<count;i++)
    {
        console.log(await alltext.nth(i).innerText());
    }*/
})

test("textcontent",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let alltext:Locator= page.locator(".product-title");
    let count=await alltext.count();
    for(let i=0;i<count;i++)
    {
        console.log(await alltext.nth(i).textContent());
    }
})

test("allinnertext",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let allinnertext:string[]= await page.locator(".product-title").allInnerTexts();
    console.log(allinnertext);
})

test("allTextContent",async({page})=>{
    
await page.goto("https://demowebshop.tricentis.com/");
    let allTextContent:string[]= await page.locator(".product-title").allTextContents();
    console.log(allTextContent);
})

test("inputvalue",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
await page.locator("input#small-searchterms").fill("mobile");
await page.waitForTimeout(2000);
let input1:string=await page.locator("input#small-searchterms").inputValue();
console.log(input1);
})
