import {test} from '@playwright/test'
test("dropdowndemo",async({page})=>{

await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");
let country= page.locator("#select3");
await country.selectOption({value:'India'});
let state=page.locator("#select5");
await state.selectOption({label:'Kerala'});
let city=page.locator("//label[text()='City']/..//select");
await city.selectOption({index:1});
await page.waitForTimeout(2000);
let alloptions=await country.allTextContents();
console.log(alloptions);
let selectedcountry=await country.inputValue();
console.log(selectedcountry);
let randomcountry= await page.locator("#select3 option[value='Canada']").textContent();
console.log(randomcountry);
})
