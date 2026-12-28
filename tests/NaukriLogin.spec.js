const { test, expect } = require('@playwright/test')

const NaukriLogin = require('../Pages/Naukri.js')

const naukriData = require('../TestData/naukriInput.json')

naukriData.forEach((data) => {

   test(`multiple input ${data.email}`, async ({ page }) => {

      let nauLogin = new NaukriLogin(page);
      await nauLogin.navigatesToNaukri()
      await nauLogin.enterLogin()
      await nauLogin.enterEmailId(data.email)
      await nauLogin.enterEmailPassword(data.password)
      await nauLogin.enterLoginClick()

   })


})














