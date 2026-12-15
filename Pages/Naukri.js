class NaukriLogin{

constructor(page){

    this.page = page
    this.LoginBtn = page.locator("//a[text()='Login']") 
    this.EmailId = page.locator("//input[@placeholder='Enter your active Email ID / Username']")
    this.EmailPassword = page.locator("//input[@placeholder='Enter your password']")
    this.LoginClick = page.locator("//button[text()='Login']")

}


async navigatesToNaukri(){
    await this.page.goto("https://www.naukri.com/")
}

async enterLogin(){
    await this.LoginBtn.click()
}

async enterEmailId(name){
    await this.EmailId.fill(name)
}

async enterEmailPassword(name){
    await this.EmailPassword.fill(name)
}

async enterLoginClick(){
    await this.LoginClick.click()
}

}

module.exports=NaukriLogin