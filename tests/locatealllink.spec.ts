plimport  {test,Locator} from '@playwright/test';
    test("linkdisplay",async({page})=>{
        await page.goto("https://demowebshop.tricentis.com");
    let link=  page.locator("//a");
    let linkcount:number=await link.count();
    for(let i=0;i<linkcount;i++)
    {
        console.log(await link.nth(i).innerText());
 
    }
    })

    test("addtocart",async({page})=>{
await page.goto("https://www.saucedemo.com/");
await page.getByPlaceholder("Username").fill("standard_user");
await page.getByPlaceholder("Password").fill("secret_sauce");
await page.locator("#login-button").click();
let cartbuttons:Locator[]=  await page.locator(".btn_inventory").all();
await page.waitForTimeout(2000);
/*let cartcount:number=await cartbutton.count();
for (let i=0;i<cartcount;i++)
{
    await cartbutton.nth(i).click();
}
*/
for (let c of cartbuttons)
{
await c.click();
console.log("clicked");
await page.waitForTimeout(2000);
}

    })


    //Program to print last 2 out of 6 product details in demowebshop

    test.only("xpathindex",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
//let prod1:Locator=  page.locator("//h2[@class='product-title']");
//console.log(await prod1.innerText());
let prod2:Locator=  page.locator("(//h2[@class='product-title'])[position()=4]");
console.log(await prod2.textContent());
//
/*let prodcount:number=await prod.count();
console.log(prodcount);
for(let i=0;i<prodcount;i++)
{
    console.log(`prod  (${i}) is: `);
        console.log(await prod.nth(i).innerText());
}*/
    })