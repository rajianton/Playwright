import {Page,Locator,expect} from '@playwright/test'
class addtoCart
{
    page:Page;
    addtocart:Locator;
cartbutton:Locator;
checkout:Locator
constructor(page:Page)
{
    this.page=page;

    this.addtocart=page.getByTestId("add-to-cart-sauce-labs-backpack");
this.cartbutton=page.getByTestId("shopping-cart-link");
this.checkout=page.getByTestId("checkout");

}
async addtocart1()
{
    await this.addtocart.click();
await this.cartbutton.click();
await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html");
await this.checkout.click();
await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
}
}

export default addtoCart;