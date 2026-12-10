import {test,expect,Locator} from '@playwright/test'
test("test1",async({page})=>{
    await page.goto("https://automationexercise.com/products");
    await page.locator("//a[@href='/product_details/1']").hover();
    await page.locator("(//a[@data-product-id='1'])[1]").click();
    await page.locator("div.modal-header").isVisible();
    let msessage:Locator=page.locator("//p[text()='Your product has been added to cart.']")
await expect(msessage).toBeVisible();


})

test.only("testcase2",async({page})=>{
    await page.goto("https://www.google.com/");
    await page.locator("//textarea[@aria-label='Search']").fill("api");
    await page.waitForLoadState("load");
    let autosugg:Locator[]=await page.locator("//div[starts-with(@class,'wM6W7d')]").all();
    await page.waitForLoadState("load");
    
   for( let item of autosugg)
    {
        let search=await item.textContent();
        if (search?.includes("api testing"))
        {
            item.click();
           
    
    
            break;
        }
  
    }

    await expect(page).toHaveURL(/api/);
    
})  