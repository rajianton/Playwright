import {test,expect} from '@playwright/test'
import data from '../testdata/saucedemotestdata.json'
import SauceDemoLoginPage from '../pages/saucedemologin'
test("SauceDemowithPom",async({page})=>{
let sdlp=new SauceDemoLoginPage(page);
sdlp.inputdata(data.url,data.username,data.password);
})