// const {test,chromium} = require('@playwright/test');
// const  NaukriLogin = require('../Pages/Naukri.js');


// describe('all suite',()=>{
  
//    let browser;
//    let context;  
//    let page;
//    let LoginPage;
    


// it ('test case1',async ()=> {
//   await LoginPage.enterEmailId("vasanthrajethiraj@gmail.com");
//   await LoginPage.enterEmailPassword("Vasanth21@");
//   await LoginPage.enterLoginClick();
// })

// before('open browser and goto naukri url',async ()=> {
//      browser = await chromium.launch({headless:false});   
//      context  = await browser.newContext(); 
//      page = await context.newPage();

//      LoginPage = new NaukriLogin(page);
//       await LoginPage.navigatesToNaukri();
//       await LoginPage.enterLogin();
 
// })

// after('close browser',async ()=> {
//     await browser.close();
// })

// beforeEach('before test',async ()=>{
//    await console.log("Take the screenshot before it execution");
// })

// afterEach('before test', async ()=>{
//     await console.log("Take the screenshot after it execution");
// })




// })