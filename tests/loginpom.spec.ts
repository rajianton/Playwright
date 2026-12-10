import {test} from '@playwright/test'
 import data from "../testdata/data.json"
import LoginPage from "../pages/loginpage.ts"
import dotenv from "dotenv"
dotenv.config({override:true});
test("login+pom",async({page})=>{
let lp=new LoginPage(page);
await page.goto(process.env.URL!);
await lp.username.fill(process.env.username!);
await lp.password.fill(process.env.password!);
await lp.loginbutton.click();
})

test("login+pom+ddtjson", async({page})=>
{
    let lp=new LoginPage(page);
    await page.goto(data.url);
    await lp.username.fill(data.username);
    await lp.password.fill(data.password);
    await lp.loginbutton.click();
})

test.only("login+pom+loginmethod",async({page})=>{
    let lp=new LoginPage(page);
lp.loginmethod(data.url,data.username,data.password);


}

)
