const { expect } = require("@playwright/test");

exports.HomePage = class HomePage{

constructor(page){

    this.page=page;
    this.itemList='//div[@id="inventory_container"]//div//a//div';
    //this.addToCart ='//button[normalize-space="Add to cart"]';

    
}

async verifyHomepageTitle(){

    await expect (this.page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect (this.page).toHaveTitle("Swag Labs");
}

async selectProduct(itemname){
    const itemList = await this.page.$$(this.itemList);

    for(const item of itemList){

        if(itemname === await item.textContent()){
            await item.click();
            break;
        }


    }
    
};

}