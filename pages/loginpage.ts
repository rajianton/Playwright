import {Page,Locator} from '@playwright/test'
class LoginPage
{
    page:Page;
    username:Locator;
    password:Locator;
    loginbutton:Locator;
    constructor(page:Page)
    {
        this.page=page;
        this.username=page.locator("input#user-name");
        this.password=page.locator("input#password");
        this.loginbutton=page.locator("input#login-button");

    }
    async loginmethod(url1:string, username1:string, password1:string)
    {
    
        await this.page.goto(url1);
        await this.username.fill(username1);
        await this.password.fill(password1); 
        await this.loginbutton.click();
    }
}
export default LoginPage