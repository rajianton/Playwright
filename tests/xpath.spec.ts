import {test,Locator} from '@playwright/test';
test("youtube",async({page})=>{
    await page.goto("https://www.youtube.com/");
await page.getByPlaceholder("Search").fill("megham");
await page.locator("//a[@id='video-title' and title='Megham Full Movie 4K Remastered | Mammootty | Dileep | Priya Gill | Pooja Batra | Priyadarshan']");
})

test("testby surrounding",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/gift-cards");
await page.locator("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']").click();
})


test.only("ease mytrip surrounding",async({page})=>{
    await page.goto("https://www.easemytrip.com/");
    await page.locator("input#ddate").click();
    await page.locator("//div[text() ='Oct 2026'] /../..//li[@id='fiv_2_27/10/2026']").click();
    //await page.locator("//li[contains (@id,'27/10/2026')]").click();
    await page.waitForTimeout(2000);

    

})

test("xpathstartswith", async({page})=>{
    await page.goto("https://www.amazon.in/");
await page.locator("//input[starts-with(@placeholder,'Search')]").fill("iphone");
await page.locator("//input[starts-with(@id,'nav-search')]").click();

})

test("xpathbyindex",async({page})=>{

await page.goto("https://demowebshop.tricentis.com/");
await page.locator("(//input[@value='Add to cart'])[1]").click();
})

test("normalise_space",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
await page.locator("(//a[normalize-space(text())='Books'])[1]").click();
})


test("xpathbyaxes",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("//input[@id='small-searchterms']").fill("laptop");
    await page.waitForTimeout(3000)
    await page.locator("//input[@id='small-searchterms']/following-sibling::input").click();
})