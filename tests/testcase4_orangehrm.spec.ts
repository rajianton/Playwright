import {test,expect} from '@playwright/test'
test("adduser",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForLoadState('domcontentloaded');
    await page.getByPlaceholder("Username",{exact:true}).fill("Admin");
    await page.getByPlaceholder("Password",{exact:true}).fill("admin123");
    await page.locator("//button[@type='submit']").click();
    await expect(page).toHaveURL(/dashboard/);
await page.locator("//span[text()='PIM']").click();
await page.locator("[class='oxd-button oxd-button--medium oxd-button--secondary']").click();
await page.locator("input[name='firstName']").fill("Raji");
await page.locator("input[name='lastName']").fill("Antony");
await page.locator("button[class='oxd-button oxd-button--medium oxd-button--secondary orangehrm-left-space']").click();
await expect(page).toHaveURL(/viewPersonalDetails/);
await page.locator("(//a[@class='oxd-topbar-body-nav-tab-item'])[1]").click();
await page.locator("(//input[starts-with(@placeholder,'Type for hints...')])[1]").fill("Raji");
await page.locator("button[class='oxd-button oxd-button--medium oxd-button--secondary orangehrm-left-space']").click();
await page.locator("p[class='oxd-userdropdown-name']").click();
await page.locator("//a[text()='Logout']").click();

})