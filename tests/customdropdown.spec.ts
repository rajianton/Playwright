import {test,Locator,expect} from '@playwright/test'
test("customdropdow",async({page})=>{
await page.goto("https://demoqa.com/select-menu ");
await page.locator("//div[text()='Dr.']").click();

})

test.only("autosuugest",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator("input#twotabsearchtextbox").fill("shoes");
    let suggestion:Locator[]=await page.locator("//div[@role='row']").all();
    for(let a of suggestion)
    {

        let search=await  a.textContent();
        console.log(search);
        if (search?.includes("for woman"))
        {
          await a.click();
break;

    }
}
page.waitForNavigation();
await expect(page).toHaveURL("https://www.amazon.in/s?k=shoes+for+woman&crid=2P7KTL23OTD9C&sprefix=shoes%2Caps%2C271&ref=nb_sb_ss_mvt-t11-ranker_2_5");
await page.waitForTimeout(5000);
})