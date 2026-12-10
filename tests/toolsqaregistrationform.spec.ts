import {test,expect,Locator} from '@playwright/test'
import registrationdata from "../testdata/registrationdata.json"
test("registration",async({page})=>{
    await page.goto("https://demoqa.com/automation-practice-form");
let fname=registrationdata.firstname;
let secondname=registrationdata.lastname;
let email=registrationdata.email;
let gender=registrationdata.gender;
let mobile=registrationdata.Mobile;
let dob=registrationdata.dob;
let subject=registrationdata.Subjects;
let hobbies=registrationdata.Hobbies;

let file=registrationdata.file;

let address=registrationdata.address;
let state=registrationdata.state;
let city=registrationdata.city;
await page.getByPlaceholder("First Name").fill(fname);
await page.getByPlaceholder("Last Name").fill(secondname);
await page.getByPlaceholder("name@example.com").fill(email);
await page.getByText(registrationdata.gender).click();   
await page.getByPlaceholder("Mobile Number").fill(mobile);
await page.locator("input#dateOfBirthInput").fill(dob);
await page.locator("input#subjectsInput").fill(subject);
await page.locator("input#subjectsInput").press("Enter");

console.log(registrationdata.Hobbies);
for (const hob of hobbies)
{
  let hobby=await page.getByLabel(hob).check();
  await expect(page.getByLabel(hob)).toBeChecked();

}

await page.locator("input#uploadPicture").setInputFiles(file);
await page.locator("textarea#currentAddress").fill(address);
await page.locator("input#react-select-3-input").fill(registrationdata.state);
reawait page.locator("input#react-select-3-input").press("Enter");
await page.locator("input#react-select-4-input").fill(registrationdata.city);
await page.locator("input#react-select-4-input").press("Enter");

await page.locator("button[type='submit']").click();
await expect(page.locator("iframe[title='Criteo GUM iframe']")).toBeAttached();
await page.waitForTimeout(2000);
})