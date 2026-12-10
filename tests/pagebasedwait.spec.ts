import {test,Locator,expect} from '@playwright/test';
test("pagebasedwait",async({page})=>{
await page.goto("https://www.amazon.in/");
await page.locator("#nav-cart-count-container").click();
await page.waitForLoadState('domcontentloaded');
//await page.waitForLoadState('load');
await page.waitForLoadState('networkidle');
await expect(page).toHaveURL(/cart/);
})

test("waitforevent",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0 ");
    await page.locator("#writeArea").fill("Downloading a file");
    let [downloadfile]= await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])
    console.log(await downloadfile.path());
})


//custom wait

test("customwait",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator("#nav-cart-count-container").click();
    await page.waitForFunction(()=>{
         return (document.readyState==='complete');
    })
    await expect(page).toHaveURL(/cart/);
})

test.only("customautosuggestion",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator("input#twotabsearchtextbox").fill("shoes");
    await page.waitForFunction(()=>{
        let element=document.querySelectorAll(".s-suggestion-container")
      return element.length>1  
    })
let autosuggest:string[]=await page.locator("//div[@role='row']").allInnerTexts();
console.log(autosuggest);

       
})