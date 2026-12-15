const {test,expect} = require('@playwright/test')

const LoginPage = require('../Pages/LoginPages.js')

const testdata = require('../TestData/testinput.json')
   
testdata.forEach((data)=>{

   test(`Login input ${data.username}`,async({page})=>{

        let LoignHrm = new LoginPage(page);

        await LoignHrm.navigateHrmLoginPage();
        await LoignHrm.enterUsername(data.username);
        await LoignHrm.enterPassword(data.password);
        await LoignHrm.clickLoginBtn()

        await page.waitForTimeout(3000)

   })




})
