

class LoginPage{

    constructor(page){


        this.page=page;
        this.userName = page.locator("//input[@name='username']")
        this.passWord = page.locator("//input[@type='password']")
        this.loginBtn = page.locator("//button[text()=' Login ']")
        this.dashBoard = page.locator('//h6[text()="Dashboard"]')
    }

   async navigateHrmLoginPage(){

       await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    }

    async enterUsername(username){

      //await page.locator("").fill(name)
       await this.userName.fill(username);

    }
    async enterPassword(password){

      await  this.passWord.fill(password);
    }
    async clickLoginBtn(){

       await this.loginBtn.click();
    }

    async login(username,password){

          await  this.userName.fill(username);
          await  this.passWord.fill(password);
          await this.loginBtn.click();
        
    }


    async dashBoardisVisible(){
        await this.dashBoard.isVisible();
    }

}

module.exports=LoginPage;