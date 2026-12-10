import {test} from '@playwright/test'
import excel from "exceljs"
import path from "path"
test("writing data",async({page})=>{
let book=new excel.Workbook();
//await book.xlsx.readFile(path.join(__dirname,"../testdata/inputexcel1.xlsx"))
await book.xlsx.readFile(path.join(__dirname, "../testdata/inputexcel.xlsx"))
let sheet= book.getWorksheet("singleuser");
if (!sheet) 
{
 book.addWorksheet("singleuser");
}
sheet!.getRow(2).getCell(1).value="Playwright";
await book.xlsx.writeFile(path.join(__dirname, "../testdata/inputexcel.xlsx"))
})