const {test,chromium} = require  ('@playwright/test')
const LoginPage =  require ('../Pages/LoginPages');
const {assert } = require('chai');


describe('All suite',function(){

let browser;
let page;
let loginPage;

this.timeout(30000)

it('test case1',async function(){

 await loginPage.login("Admin","admin123")

})

it('test case2',async function(){

  await loginPage.dashBoardisVisible()
  assert.equal("Dashboard","Dashboard")

})


before('open the Hrm portal url',async function(){

 browser = await  chromium.launch({headless:false});
 page = await browser.newPage();
 
 loginPage = new LoginPage(page);
 await loginPage.navigateHrmLoginPage();

})

after('close browser',async function(){

    await browser.close();
})

beforeEach('before test',async function(){

    console.log("take a screenshot before")
})

afterEach('after test',async function(){
    console.log("take a screenshot after")
})





})


