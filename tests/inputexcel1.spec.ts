import {test} from '@playwright/test'
import excel from "exceljs"
import path from "path"

test("singledatafile",async({page})=>{
let book=new excel.Workbook();
await book.xlsx.readFile(path.join(__dirname, "../testdata/inputexcel.xlsx"))
let sheet= book.getWorksheet("singleuser");
let url=sheet!.getRow(2).getCell(1).toString();
let username=sheet!.getRow(2).getCell(2).toString();
let password=sheet!.getRow(2).getCell(3).toString();
console.log(url);
console.log(username);
console.log(password);
await page.goto("https://www.saucedemo.com/");
await page.getByPlaceholder("Username").fill(username);
await page.getByPlaceholder("Password").fill(password);
await page.locator("input#login-button").click();

})

let rowcount=5;
for (let row=2;row< rowcount ;row++)
{
test.only(`multipleinputexcel row ${row}`,async({page})=>{
let book=new excel.Workbook();
await book.xlsx.readFile(path.join(__dirname, "../testdata/inputexcel.xlsx"))
let sheet= book.getWorksheet("multiuser");
let url=sheet!.getRow(row).getCell(1).toString();
let username=sheet!.getRow(row).getCell(2).toString();
let password=sheet!.getRow(row).getCell(3).toString();
await page.goto("https://www.saucedemo.com/");
await page.getByPlaceholder("Username").fill(username);
await page.getByPlaceholder("Password").fill(password);
await page.locator("input#login-button").click();
await page.waitForTimeout(2000);
//console.log(`User ${row-1}  url: ${url}`);
//console.log(`User ${row-1} username: ${username}`);
//console.log(`User ${row-1} password: ${password}`);

})
}
