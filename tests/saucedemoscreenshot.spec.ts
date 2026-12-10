import {test,expect} from '@playwright/test'
test("demowebshopscreenshot",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let timestamp=Date.now();
    await page.screenshot({path:`screenshot/demo`+timestamp+`.png`,fullPage:true})
    let logo= page.getByAltText("Tricentis Demo Web Shop");
    await page.screenshot({path:`screenshot/logo`+timestamp+`.png`});
})
test("saucedemoscreenshotbyconfig",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret");
    await page.locator("input#login-button").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})