const {chromium} = require('@playwright/test')

class BasePage{

 constructor(page){
     this.page=page;
 }
 async chromeBrowser(){
       const browser = await chromium.launch({headless:false});
       const context = await browser.newContext();
       const    page = await context.newPage();     
 }

 async closeBrowser(){
     await this.page.close();

 }

 async goto(url){
    await this.page.goto(url)
 }

async fillInput(locator,value){
    await this.page.locator(locator).fill(value);
}

async clickbtn(locator){
    await this.page.locator(locator).click();
}


async pageUrl(){
   const pageUrl= await this.page.url();
    console.log(pageUrl);
}

async pageTitle(){
    const pageTitle= await this.page.title();
    console.log(pageTitle);
}

async hover(locator){
    await this.page.locator(locator).hover();
}

async doubleClick(locator){
 await this.page.locator(locator).dblClick();

}

async dragAndDrop(src,des){
await this.page.dragAndDrop(src,des);
}


async displayed(locator){
    await this.page.locator(locator).isDisplayed();
    
}

async visible(locator){
    await this.page.locator(locator).isVisible();
    
}

async hasTitle(locator){
    await this.page.locator(locator).hasTitle();
    
}

async wait(){
    await this.page.waitForTimeout(5000);
}

async goBack(){
    await this.page.goBack();
}

async goForward(){
    await this.page.goForward();
}

async reload(){
    await this.page.reload ();
}

async rightClick(){
await username.click({button:'right'}); 
}


async pressArrowDown(){
await page.keyboard.press('ArrowDown');
}

async pressControlC(){
await page.keyboard.press('Control+C');
}

async pressTab(){
await page.keyboard.press('Tab');
}

async pressControlV(){
await page.keyboard.press('Control+V');
}

async pressEnter(){
await page.keyboard.press('Enter');
}

async enable(locator){
    await this.page.locator(locator).isEnable();
}

async textContent(locator){
    await this.page.locator(locator).textContent();
}

async innerText(locator){
    await this.page.locator(locator).innerText();
}


async allInnerText(locator){
    await this.page.locator(locator).allInnerText();
}




}


module.exports=BasePage;





