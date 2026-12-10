import {test,Locator,expect} from '@playwright/test'
test('waitfor', async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator("input#twotabsearchtextbox").fill("shoes");
//await page.locator("//div[@role='row']",{hasText:'for woman'}).waitFor();
//await page.locator("//div[@role='row']",{hasText:'for woman'}).first().waitFor({timeout:2000});
//wait page.locator("//div[@role='row']").first().waitFor({state:'visible'});
await page.waitForSelector("//div[@role='row']");
let autosuggest:string[]=await page.locator("//div[@role='row']").allInnerTexts();
console.log(autosuggest);
})

    test.only("pagewait",async({page})=>{
        await page.goto("https://the-internet.herokuapp.com/login");
        let uname:Locator=page.locator("//input[@name='username']");
let password:Locator= page.locator("//input[@name='password']");
await uname.fill("tomsmith");
await password.fill("SuperSecretPassword!");
let submit:Locator=page.locator("button[type='submit']");
await Promise.all
([
    page.waitForNavigation(),
    submit.click()
])
await expect(page).toHaveURL(/secure/);
    })