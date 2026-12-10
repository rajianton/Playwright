import {test} from "@playwright/test"
test.skip("test1",()=>{
    console.log("Test1 executed");
})
test.fixme("test2",()=>{
    console.log("Test2 executed");
})
test("test3",()=>{
    console.log("Test3 executed");
})

test.fail("Automationfail",async({page})=>{
    await page.goto("https://demoweb.tricentis.com");
})

test("Annotation slow",async({page})=>{
test.slow();
console.log(test.info().timeout);
})
test("Annotation settimeout",async({page})=>{
test.setTimeout(60000);
console.log(test.info().timeout);
}

)


test.describe("login",()=>{
    test("Valid login",({page})=>{
        console.log("Valid login");
    })
    test("Invalid login",({page})=>{
        console.log("Invalid login");
    })
})