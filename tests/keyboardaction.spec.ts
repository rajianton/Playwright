import {test} from '@playwright/test'

test("keyboard",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
await page.locator("#name").click();
await page.keyboard.type("Raji");// one at a time
//await page.keyboard.insertText("Raji")//at a go
//press
await page.keyboard.press("Control+A");
await page.keyboard.press("Control+C");
await page.keyboard.press("Tab");
await page.keyboard.press("Control+V");
//down

await page.keyboard.down("Tab");
await page.keyboard.up("Tab");
await page.keyboard.insertText("raji@123");
await page.waitForTimeout(2000);
})

test("uppercase",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");

   
    
    await page.locator("#name").click();
    
    //await page.keyboard.press("CapsLock");
    await page.keyboard.press("Shift+r");
    await page.keyboard.press("Shift+a");
    await page.keyboard.press("Shift+j");
    await page.keyboard.press("Shift+i");
    await page.waitForTimeout(2000);

})
test.only("dropdowndemo",async({page})=>{

await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");
let country= page.locator("#select3");
await country.selectOption({value:'India'});
let state=page.locator("#select5");
await state.selectOption({label:'Kerala'});
let city=page.locator("//label[text()='City']/..//select");
await city.selectOption({index:1});
await page.waitForTimeout(2000);
})