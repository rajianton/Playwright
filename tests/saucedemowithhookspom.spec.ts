import {test,expect,Locator} from '@playwright/test'
import data from "../testdata/saucedemotestdata.json"
import SauceDemoLoginPage from '../pages/saucedemologin';
import data1 from '../testdata/userinfo.json'
import addtoCart from "../pages/addtocart";
import checkOut from '../pages/checkout';

test.only("Saucedemo-test1",async({page})=>{

let sd1=new SauceDemoLoginPage(page);
    sd1.inputdata(data.url,data.username,data.password,data.assertion);
   
let ac=new addtoCart(page);
ac.addtocart1();
//let co=new checkOut(page);
//co.checkout(data1.firstname,data1.lastname,data1.zipcode);


})
test("Saucedemo test2",async({page})=>{
let itemtoselect:Locator=page.locator(".product_sort_container");
await itemtoselect.selectOption({label:'Price (low to high)'});
await page.locator("(//div[@class='inventory_item_price'])[1]").click();
await page.locator("#add-to-cart-sauce-labs-onesie").click();

})
/*test.beforeEach("Navigate and login",async({page})=>{
    let sd1=new SauceDemoLoginPage(page);
    sd1.inputdata(data.url,data.username,data.password,data.assertion);
   
})*/
/*test.afterEach("Logout and close browser",async({page})=>{
await page.locator("button#react-burger-menu-btn").click();
await page.locator("//a[text()='Logout']").click();

})*/