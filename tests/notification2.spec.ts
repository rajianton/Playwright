import {test} from '@playwright/test'
test("notification", async({browser})=>{
    let context1=await browser.newContext({
        permissions: ["notifications"]
    }
    );
    await context1.clearPermissions(); //to revoke permissions
    let page=await context1.newPage();
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0");
await page.locator("button#browNotButton").click();
let result=await page.evaluate(()=>{
    return Notification.requestPermission();
})
console.log(result);
})