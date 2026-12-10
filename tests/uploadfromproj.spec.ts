import {test,expect} from '@playwright/test'
import path from "path"
test("uploadfromproj",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
await page.locator("input#singleFileInput").setInputFiles([path.join(__dirname, "../upload/doc1.txt")])
await page.locator("//button[text()='Upload Single File']").click();
await expect(page.locator("#singleFileStatus")).toContainText(/doc1.txt/);
})

test("multiplefilefromproj",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname, "../upload/doc1.txt"),path.join(__dirname, "../upload/doc2.txt")])
await page.locator("//button[text()='Upload Multiple Files']").click();
await expect(page.locator("p#multipleFilesStatus")).toContainText(/doc1\.txt[\s\S]*doc2\.txt/);
})