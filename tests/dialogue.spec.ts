import {test} from '@playwright/test'
test("dialog", async({page})=>{
    await page.goto("https://automationpractice.blogspot.com/");
    page.once("dialog")
})
