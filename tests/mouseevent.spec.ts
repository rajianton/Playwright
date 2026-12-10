import {test,Locator,expect} from '@playwright/test'
test("mouselocator",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0");
    await page.locator("button#btn").click();
    await expect(page.locator(".text-green-600")).toContainText('You selected "Yes"');
await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0");
await page.locator("#btn").click({button:'right',clickCount:2,delay:1000});
await page.locator("//button[text()='Yes']").click();
await expect(page.locator("span.text-green-600")).toContainText("selected");

let box=await page.locator("#btn").boundingBox();
await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{button:'right'});
await page.locator("//button[text()='Yes']").click();
await expect(page.locator("span.text-green-600")).toContainText("selected");

await page.locator("#btn").dblclick();
await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{clickCount:2});
await page.mouse.dblclick(box!.x+box!.width/2,box!.y+box!.height/2);



})

//mouse hover and click and hold

test("mouse hover",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0");
await page.locator("#circle").hover();
let box=await page.locator("#circle").boundingBox();
page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2);
await page.mouse.down();
await page.waitForTimeout(2000);
await page.mouse.up();

})
test("drag and drop",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2");
    let source:Locator= page.locator("div[text()='Mobile Charger']");
    let target:Locator=page.locator("div[text()='Mobile Accessories'/parent::div");
    await source.dragTo(target);

//mouse action
let box= await page.locator("div[text()='Mobile Charger']").boundingBox();
    await page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2);
    await page.mouse.down();
    let target1=await page.locator("div[text()='Mobile Accessories'/parent::div").boundingBox();
await page.mouse.move(target1!.x+target1!.width/2,target1!.y+target1!.height/2);
await page.mouse.up();
await page.waitForTimeout(2000);

//hover,drag,drop

await page.locator("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2").hover();
await page.mouse.down();
 page.locator("div[text()='Mobile Accessories'/parent::div");
    await page.mouse.up();
await page.waitForTimeout(2000);
})

test("scrolling",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical");
    await page.mouse.wheel(0,1000);
    await page.waitForTimeout(2000);
    await page.mouse.wheel(0,-500);
})
test("scrollintoview",async({page})=>{
await page.goto("https://doodles.google/");
await page.locator("#monthDropdown").scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);
})

//sliding assingnment

test.only("slidex",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/slider?sublist=0");
let slide:Locator= page.locator("#slide");
    let target1= await page.locator("#slide").boundingBox();
    
    await page.mouse.move(target1!.x+target1!.width/2,target1!.y+target1!.height/2);
    console.log(target1!.x+target1!.width/2);
    console.log(target1!.y+target1!.height/2);
    await page.mouse.down();
    await page.mouse.move(0,6000,{steps:2})
    await page.mouse.up();
    //await page.screenshot({path: 'mouseposition.png'})
    //await page.waitForTimeout(3000);
    
})