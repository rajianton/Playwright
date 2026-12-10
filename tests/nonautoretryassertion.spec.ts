import {test,expect,Locator} from '@playwright/test'

test("nonautoretry", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
let urlofapp:string=page.url();
expect (urlofapp).toBe("https://demowebshop.tricentis.com/");
let pagetitle:string=await page.title();
expect(pagetitle).toBe("Demo Web Shop");
//let text1:string=  await page.locator("//h2[@class='product-title']/..//a[.='$25 Virtual Gift Card']").innerText();
let text2:string=  await page.locator("//h2//a[.='$25 Virtual Gift Card']").innerText();
expect (text2).toContain('$25 Virtual Gift Card');
expect(text2).toMatch(/Gift Card/);
expect (urlofapp).toContain("demowebshop");
expect (urlofapp).toMatch(/demowebshop/);
let link=await page.locator("//a").count();
console.log(link);
expect (link).toBeGreaterThan(50);
let name=10;
expect (name).toBeTruthy();
let a
expect (a).toBeFalsy();
})