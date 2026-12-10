import {test,Locator,expect} from '@playwright/test';
test("autoretryassertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
await expect(page).toHaveTitle("Demo Web Shop");
let logo:Locator=page.getByAltText("Tricentis Demo Web Shop");
await expect(logo).toBeVisible();
let text1:Locator=page.locator("input#small-searchterms");
await text1.fill("Books");
console.log(await text1.inputValue());
await expect(text1).toHaveValue("Books");
let text2=page.locator("//h2[@class='product-title']//a[.='$25 Virtual Gift Card']").innerText();
expect(text2).toContain('Virtual Gift');
//await expect(page).toHaveScreenshot();
})