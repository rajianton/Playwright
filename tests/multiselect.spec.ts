import {test,Locator} from '@playwright/test'
test("multiselect",async(
    {page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1");
let multiselect: Locator= page.locator("#select-multiple-native");
//value
multiselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},{value:'Mens Casual Premium Slim Fit T-Shirts '}]);
//label
multiselect.selectOption([{label:'Fjallraven - Foldsac...'},{label:'Mens Casual Premium ...'}]);
//index
multiselect.selectOption([{index:0},{index:1},{index:2}]);

await page.waitForTimeout(3000);
//deselect
multiselect.selectOption([{label:'Fjallraven - Foldsac...'}])
await page.waitForTimeout(2000);

//deselect all
multiselect.selectOption([]);
await page.waitForTimeout(2000);



    }

)