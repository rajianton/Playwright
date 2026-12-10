import {test,expect,Locator} from '@playwright/test';
test ("SauceDemo login",async({page})=>
{
    await page.goto("https://saucedemo.com/");
    let username:Locator=page.getByPlaceholder("Username");
    await username.fill("standard_user");

    let password:Locator=page.getByPlaceholder("Password");
    await password.fill("secret_sauce")
    let submit:Locator=page.getByTestId("login-button");
    await submit.click();
    
 await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
 let item1:Locator=page.getByAltText("Sauce Labs Backpack");

await item1.click()
let addcart:Locator=page.getByTestId("add-to-cart");
await addcart.click();
let cartbadge:Locator= page.getByTestId("shopping-cart-badge");
await cartbadge.click(); 
await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
page.locator("[name='checkout']").click();
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
})