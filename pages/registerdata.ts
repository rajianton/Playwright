import {Page,Locator} from '@playwright/test'
class RegisterPage
{
    page:Page;
    Firstname:Locator;
    Lastname:Locator;
    Email:Locator;
    Male:Locator;
    Female:Locator;
Othergender:Locator;
Mobile:Locator;
 Dob:Locator;
Subjects:Locator;
Sports:Locator;
Reading:Locator;
Music:Locator;
Picture:Locator;
Address:Locator;
State:Locator;
City:Locator;
Submit:Locator;
constructor(page:Page)
{
    this.page=page;
    this.Firstname=page.getByPlaceholder("First Name");
    this.Lastname=page.getByPlaceholder("Last Name");
    this.Email=page.getByPlaceholder("name@example.com");
    this.Male=page.locator("input#gender-radio-1");
    this.Female=page.locator("input#gender-radio-2");
    this.Othergender=page.locator("input#gender-radio-3");
    this.Mobile=page.getByPlaceholder("Mobile Number");
    this.Dob=page.locator("input#dateOfBirthInput");
    this.Subjects=page.locator("input#subjectsInput");
    this.Sports=page.locator("input#hobbies-checkbox-1");
    this.Reading=page.locator("input#hobbies-checkbox-2");
    this.Music=page.locator("input#hobbies-checkbox-3");
    this.Picture=page.locator("input#uploadPicture");
    this.Address=page.locator("textarea#currentAddress");
    this.State=page.locator("input#react-select-3-input");
    this.City=page.locator("input#react-select-4-input");

this.Submit=page.locator("button[type='submit']");
}
async launchurl(url:string)
{
    await this.page.goto(url);
}
async enterdetails(fname: string, lname:string, email:string)
{
   await  this.Firstname.fill(fname);
   await this.Lastname.fill(lname);
   await this.Email.fill(email);
}
async gendername(gname:string)
{
    if (gname=="Male")
    {
        await this.Male.check();
    }
        else if(gname=="Female")
        {
            await this.Female.check();
        }
        else if (gname=='Others')
        {
            await this.Othergender.check();
        }
    }
    async mobilenumber(mobile: string)
    {
    await this.Mobile.fill(mobile);
 
    }
    async enterdate(date:string)
    {
        await this.Dob.fill(date);
    }
    async entersubject(subject: string)
    {
await this.Subjects.fill(subject);
await this.page.keyboard.press('Enter');


    }
    async hobbies(hobby:string[])
    {
        for (const hob of hobby)
        {
            if(hob === "Sports")
            {
                await this.Sports.click();

            }
            else if (hob==='Reading')
            {
                await this.Reading.click();
            }
            else if (hob==='Music')
            {
                await this.Music.click();
            }
        }
    }
    async setpicture(path:string)
    {
        await this.Picture.setInputFiles(path);
    }
    async enteraddress(address:string)
    {
        await this.Address.fill(address);
    }
    async inputstatecity(state:string, city:string)
    {
        await this.State.fill(state);
        await this.page.keyboard.press('Enter');
        await this.City.fill(city);
        await this.page.keyboard.press('Enter');
    }
    async submitform()
    {
        await this.Submit.click();
    }
}
export default RegisterPage
