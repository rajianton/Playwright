import {test,expect} from '@playwright/test'
import path from "path";

test.only("uploadfile",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
await page.locator("input#singleFileInput").setInputFiles("C:/Users/rajia/OneDrive/Documents/Raji/Playwright_QSpiders/Notes/Assertion.pdf");
await page.locator("//button[text()='Upload Single File']").click();
await expect(page.locator("#singleFileStatus")).toContainText(/Assertion.pdf/);
})
test("uploadmultiplefile",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
await page.locator("input#multipleFilesInput").setInputFiles(["C:/Users/rajia/OneDrive/Documents/Raji/Playwright_QSpiders/Notes/Assertion.pdf","C:/Users/rajia/OneDrive/Documents/Raji/Playwright_QSpiders/Notes/BuiltInLocator.pdf"]);
await page.locator("//button[text()='Upload Multiple Files']").click();
await expect(page.locator("p#multipleFilesStatus")).toHaveText(/Assertion\.pdf[\s\S]*BuiltInLocator\.pdf/);
})

