
import {test,expect,Locator} from '@playwright/test';
test("custom message demo",async({page})=>{
    
await page.goto("https://demowebshop.tricentis.com/");
let urlofapp:string=page.url();
expect.soft (urlofapp,"URL doent match with expected URL").toBe("https://saucedemo.com/");
let pagetitle:string=await page.title();
expect.soft(pagetitle,"Title not matching with expected title").toBe("Insta");
let text1:string=  await page.locator("//h2[@class='product-title']/..//a[.='$25 Virtual Gift Card']").innerText();
//let text2:string=  await page.locator("//h2//a[.='Prize']").innerText();
expect.soft (text1, "Text displayed doesnot match with the expected text").toContain('Prize');
//expect(text2).toMatch(/Gift Card/);
})