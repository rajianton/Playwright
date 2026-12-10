import {test,expect} from '@playwright/test'
import RegisterPage from '../pages/registerdata'
import  Data from '../testdata/registrationdata.json'
test("register",async({page})=>{
let rd=new RegisterPage(page);
await rd.launchurl(Data.url);
await rd.enterdetails(Data.firstname,Data.lastname,Data.email);
await rd.gendername(Data.gender);
await rd.mobilenumber(Data.Mobile);
await rd.enterdate(Data.dob);
await rd.entersubject(Data.Subjects);
await rd.hobbies(Data.Hobbies);
await rd.setpicture(Data.file);
await rd.enteraddress(Data.address);
await rd.inputstatecity(Data.state,Data.city);
await rd.submitform();
await page.waitForTimeout(2000);
})