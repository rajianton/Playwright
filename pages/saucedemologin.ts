import {Page,Locator,expect} from '@playwright/test'
class SauceDemoLoginPage
{
    page:Page;
username:Locator;
password:Locator;
submit:Locator;
assertion:Locator;
//addtocart:Locator;
//cartbutton:Locator;
//checkout:Locator;
//firstname:Locator;
//lastname:Locator;
//zipcode:Locator;
//continue:Locator;
//paymentconfirm:Locator;
//finish:Locator;
constructor(page:Page)
{
    this.page=page;

    this.username=page.getByPlaceholder("Username");
    this.password=page.getByPlaceholder("Password");
    this.submit=page.locator("input#login-button");
    this.assertion=page.locator("//div[text()='Swag Labs']");
//this.addtocart=page.getByTestId("add-to-cart-sauce-labs-backpack");
//this.cartbutton=page.getByTestId("shopping-cart-link");
//this.checkout=page.getByTestId("checkout");
//this.firstname=page.getByTestId("firstName");
//this.lastname=page.getByTestId("lastName");
//this.zipcode=page.getByTestId("postalCode");
//this.continue=page.getByTestId("continue");
//this.paymentconfirm=page.locator("//div[text()='Payment Information:']");
//this.finish=page.getByTestId("finish");
}
async inputdata(url:string,username:string, password: string,assertion:string)
{
    await this.page.goto(url);
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
       await expect(this.assertion).toBeVisible();                                                                                                                                                                                                                                                                                                                                                                                   ;
}
}
export default SauceDemoLoginPage