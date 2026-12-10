import {Page,expect,Locator} from '@playwright/test'
class checkOut{
    page: Page;
    firstname:Locator;
    lastname:Locator;
    zipcode:Locator;
    continue:Locator;
    paymentconfirm:Locator;
    finish:Locator;
    constructor(page: Page)
    {
        this.page=page;
        this.firstname=page.getByTestId("firstName");
        this.lastname= page.getByTestId("lastName");
        this.zipcode=page.getByTestId("postalCode");
        this.continue=page.getByTestId("continue");
        this.paymentconfirm=page.locator("//div[text()='Payment Information:']");
        this.finish=page.getByTestId("finish");
    }
    async checkout(fname : string, lastname: string,zipcode :string)
    {

 this.firstname.fill(fname);
 this.lastname.fill(lastname)
this.zipcode.fill(zipcode);
this.continue.click();
await expect(this.paymentconfirm).toBeVisible();
this.finish.click();
    
    }
}
   export default checkOut;