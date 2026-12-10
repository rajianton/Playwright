import {test,expect} from '@playwright/test'
import path from 'path';
import fs from 'fs';
import {readFileSync} from 'node:fs';


test("downloadfile",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
await page.getByPlaceholder("Enter text here").fill("I am downloading a file");
let [downloadfile]=await Promise.all([
page.waitForEvent('download'),
page.locator("button#downloadButton").click()

])
console.log(await downloadfile.path());
let downfile= downloadfile.suggestedFilename();
console.log(downfile);
let downloadfolder="C:/Users/rajia/OneDrive/Documents/Raji/Playwright_QSpiders/downloadfolder"
await downloadfile.saveAs(path.join(downloadfolder,downfile));

/*local system
let downloadfolder2="C:\Users\rajia\OneDrive\Documents\Raji\downloadpath"
let downloadfile1= downloadfile.suggestedFilename();
await downloadfile.saveAs(path.join(downloadfolder2,downloadfile1));
*/

//to read Data

let filepath = path.join(downloadfolder,downfile);
let data=await fs.readFileSync(filepath,'utf-8');
await expect(data).toContain("I am downloading a file");

})
