
import {test} from '@playwright/test'
    
    test("xpathbyaxes",async({page})=>{
        page.setDefaultTimeout(20000);
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("//input[@id='small-searchterms']").fill("laptop");
    await page.waitForTimeout(3000)
    await page.locator("//input[@id='small-searchterms']/following-sibling::input").click({timeout:1000});

    

})

test("xpathstartswith", async({page})=>{
    await page.goto("https://www.amazon.in/");
await page.locator("//input[starts-with(@placeholder,'Search')]").fill("iphone");
await page.locator("//input[starts-with(@id,'nav-search')]").click({timeout:1000});

})
