const { test, chromium } = require('@playwright/test')
const xlsx = require('xlsx')
const expect = require('chai')
const NaukriLogin = require('../Pages/Naukri.js')

describe('TC_001 naukri data driven', function () {

    let browser;
    let page;
    let Login;
    this.timeout(30000);

    const WorkBook = xlsx.readFile('C://DecRIT//TestData//Data.xlsx')
    const Sheet = WorkBook.Sheets['Login'];
    const data = xlsx.utils.sheet_to_json(Sheet);

    before('open the browser and naukri', async function () {
        browser = await chromium.launch({ headless: false })

    })

    before('TC_002 to open naukri', async function () {
        page = await browser.newPage();
        Login = new NaukriLogin(page);

    })

    data.forEach((user) => {

        it(`TC_003 to verify the login ${user.username}`, async function () {
            await Login.navigatesToNaukri();
            await Login.enterLogin();
            await Login.enterEmailId(user.username);
            await Login.enterEmailPassword(user.password);
            await Login.enterLoginClick();

        })

        afterEach('to successfully login', function () {
            console.log(" to be successed")
        })

        after('close the browser', async function () {
            //await browser.close()
        })


    })





})