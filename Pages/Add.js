class AddEmpDetails{


 constructor(page){

     this.page = page;
     this.pimEnter = page.locator("//a[@href='/web/index.php/pim/viewPimModule']")
     this.AddClick = page.locator("//a[text()='Add Employee']")
     this.EmpFirst = page.locator("//input[@name='firstName']")
     this.EmpMiddle = page.locator("//input[@name='middleName']")
     this.EmpLast  = page.locator("//input[@name='lastName']")
     this.EmpIdDetails = page.locator("(//input[@class='oxd-input oxd-input--active'])[2]")
     this.saveBtn = page.locator("//button[@type='submit']") 

 }

 async enterPim(){
     await this.pimEnter.click()
 }

 async enterAddClick(){
    await this.AddClick.click()
 }

async enterEmpFirst(name){
    await this.EmpFirst.fill(name)
}

async enterEmpMiddle(name){
    await this.EmpMiddle.fill(name)
}

async enterEmplast(name){
    await this.EmpLast.fill(name)
}

async enterEmpIdDetails(name){
    await this.EmpIdDetails.fill(name)
}

async enterSaveBtn(){
    await this.saveBtn.click()
}



}
module.exports = AddEmpDetails;