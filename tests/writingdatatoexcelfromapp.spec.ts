import {test} from '@playwright/test'
import excel from "exceljs"
import path from "path"
test("writing data from app",async({page})=>{
let book=new excel.Workbook();
//await book.xlsx.readFile(path.join(__dirname,"../testdata/inputexcel1.xlsx"))
await book.xlsx.readFile(path.join(__dirname, "../testdata/inputexcel.xlsx"))
let sheet= book.getWorksheet("datafromapp");
if (!sheet) 
{
    sheet=book.addWorksheet("datafromapp");
}

await page.goto("https://www.amazon.in/");
await page.locator("input#twotabsearchtextbox").fill("books");

await page.locator("//div[@role='row']").first().waitFor();
let data=await page.locator("//div[@role='row']").allTextContents();
console.log(data);
for(let i=0;i<data.length;i++)
{
sheet!.getRow(i+1).getCell(1).value=data[i];
}
await book.xlsx.writeFile(path.join(__dirname, "../testdata/inputexcel.xlsx"))
})