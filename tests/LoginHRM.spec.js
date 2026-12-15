const{test,expect}=require('@playwright/test')

const LoginPage = require('../Pages/LoginPages');

const PimPage = require('../Pages/Pim.js')

const AddEmpDetails = require('../Pages/Add.js')

test('Login to OrangeHRM Page',async({page})=>{ 


    let loginpage = new LoginPage(page);

    await loginpage.navigateHrmLoginPage();
    await loginpage.login("Admin","admin123");
    // await loginpage.dashBoardisVisible();

    await page.waitForTimeout(3000)

     let pimpage = new PimPage(page);

    await pimpage.Pimdetails()
    await pimpage.enterEmpName("gaya") 
    await pimpage.enterEmpId("121312")
    await pimpage.enterEmpStauts("Full-Time Permanent")                          
    await pimpage.enterEmpIncludes()   
    await pimpage.enterEmpSupName("John David Doe")
    await pimpage.enterEmpJobTitle("QA Engineer")
    await pimpage.enterEmpSubUnits("Quality Assurance")
    await pimpage.clickSearchBtn()

    await page.waitForTimeout(3000)

    
    let pimAdd = new AddEmpDetails(page);
      
    await pimAdd.enterPim()
    await pimAdd.enterAddClick()
    await pimAdd.enterEmpFirst("vasanth")
    await pimAdd.enterEmpMiddle("vs")
    await pimAdd.enterEmplast("E")
    await pimAdd.enterEmpIdDetails("0379")
    await pimAdd.enterSaveBtn()

     await page.waitForTimeout(3000);
        



})