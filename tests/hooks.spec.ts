import {test,expect} from '@playwright/test'
test("test1",async()=>
    {
        console.log("add employee")
    })
    test("test2",async()=>{
        console.log("edit employee")
    })
    test("test3",async()=>{
        console.log("delete employee")
    })
    test.beforeAll(async()=>{
        console.log("connect to DB-->beforeall ");

    })
    test.afterAll(async()=>{
        console.log("disconnect DB-->afterall")
    })
    test.beforeEach(async()=>{
        console.log("navigate to url and login-->before each")
    })
    test.afterEach(async()=>{
console.log("closing the browser and logout--after each")
    })