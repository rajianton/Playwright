import {test,Locator,expect} from '@playwright/test'
test("iframe",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");
    //let frame1=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'});
    //await frame1!.locator("[name='mytext1']").fill("Raji");
    //page.framelocator

   let frame2=page.frameLocator("frame[src='frame_1.html']");
   await frame2!.locator("[name='mytext1']").fill("Raji");

    //contentframe

    //let frame3=page.locator("frame[src='frame_1.html']").contentFrame();
    //await frame1!.locator("[name='mytext1']").fill("Raji");




})
test("multipleframe",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");
    let frame1= page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'});
    await frame1!.locator("[name='mytext1']").fill("Raji");
    let frame2=page.frameLocator("frame[src='frame_2.html']");
    await frame2!.locator("input[name='mytext2']").fill("Good morning");
    let frame3=page.locator("frame[src='frame_3.html']").contentFrame();
    await frame3!.locator("input[name='mytext3']").fill("HELLO");
    let frame4=page.frameLocator("frame[src='frame_4.html']");
    await frame4!.locator("input[name='mytext4']").fill("Have a nice day!");

    
})
//Nested frame- Iframe


test.only("innerframes",async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/");
let parentframe=page.frameLocator("frame[src='frame_3.html']");
let childframe=parentframe.frameLocator("//iframe");
//let option:Locator=childframe.locator("//span[text()='Hi, I am the UI.Vision IDE']/../../..//div[@id='i6']");
let option:Locator=childframe.locator("//span[text()='I am a human']/../../..//DIV[@ID='i9']");
await option.click();
await expect(option).toBeChecked();
await page.waitForTimeout(2000);

})