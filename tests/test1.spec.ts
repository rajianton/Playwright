/*import {test,expect} from'@playwright/test'
test("Verify title",async({page})=>
{
    await page.goto("https://www.instagram.com/");
    await expect(page).toHaveTitle("Instagram");
    let page= await page.title();
    console.log(pagetitile);
})*/

import {test,expect} from'@playwright/test'
test("Verify URL",async({page})=>
{
    await page.goto("https://www.instagram.com/");
    await expect(page).toHaveURL("https://www.instagram.com/");
    let pageurl=page.url;
    
    console.log(page.url);
})


