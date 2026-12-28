const { test, expect, chromium } = require('@playwright/test');
const { assert } = require('node:console');


describe('All test suite', () => {

    before('Open chrome and goto Insta URL', () => {
        console.log('To Open Chrome and navigate to the Instagram Url')
    })

    beforeEach('before test', () => {
        console.log('Take screenshot before test')
    })

    it('Test case 1', () => {
        console.log('Instagram login')
    })

    it('Test case 2', () => {
        console.log('Instagram logout')
    })


    afterEach('After test', () => {
        console.log('Take screenshot after test')
    })

    after('Close Browser', () => {
        console.log('To cloase the browser')
    })

})