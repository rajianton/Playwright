import {test,expect,Locator} from '@playwright/test'
test("Saucedemo-test1",async({page})=>{

await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
await page.getByTestId("shopping-cart-link").click();
await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
//await page.getByTestId("continue-shopping").click();
await page.getByTestId("checkout").click();
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
await page.getByTestId("firstName").fill("Raji");
await page.getByTestId("lastName").fill("Antony");
await page.getByTestId("postalCode").fill("560043");
await page.getByTestId("continue").click();
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
await page.getByTestId("finish").click();
await expect(page.locator("//h2[text()='Thank you for your order!']")).toBeVisible();

})
test("Saucedemo test2",async({page})=>{
let itemtoselect:Locator=page.locator(".product_sort_container");
await itemtoselect.selectOption({label:'Price (low to high)'});
await page.locator("(//div[@class='inventory_item_price'])[1]").click();
await page.locator("#add-to-cart-sauce-labs-onesie").click();

})
test.beforeEach("Navigate and login",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByTestId("login-button").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})
test.afterEach("Logout and close browser",async({page})=>{
await page.locator("button#react-burger-menu-btn").click();
await page.locator("//a[text()='Logout']").click();

})