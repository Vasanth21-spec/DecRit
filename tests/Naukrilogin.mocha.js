const { test, chromium } = require('@playwright/test')
const NaukriLogin = require('../Pages/Naukri.js')


describe('all suite', function () {

    let browser;
    let page;
    let loginPages;

    this.timeout(30000);

    it('test case 1', async function () {

        await loginPages.enterLogin();
    })

    it('test case2', async function () {

        await loginPages.enterEmailId("vasanthrajethiraj@gmail.com")
        await loginPages.enterEmailPassword("Vasanth21@")
        await loginPages.enterLoginClick()
    })



    before('open the nakuri url', async function () {

        browser = await chromium.launch({ headless: false });
        page = await browser.newPage();

        loginPages = new NaukriLogin(page);
        await loginPages.navigatesToNaukri();

    })


    after('browser close', async function () {
        await browser.close()
    })

    beforeEach('before test', async function () {
        console.log("take a screenshot before")
    })

    afterEach('after test', async function () {
        console.log("take a screenshot after")
    })





})