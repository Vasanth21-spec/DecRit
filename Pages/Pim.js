class PimPage{

    constructor(page){

        this.page=page;
        this.pimPagesbt = page.locator("//a[@href='/web/index.php/pim/viewPimModule']")
        this.empName = page.locator("(//input[@placeholder='Type for hints...'])[1]")
        this.empId = page.locator("(//input[@class='oxd-input oxd-input--active'])[2]")
        this.empstatusDropDown = page.locator("(//i[@class='oxd-icon bi-caret-down-fill oxd-select-text--arrow'])[1]")
        this.empIncludes = page.locator("(//div[@class='oxd-select-text-input'])[2]")
        this.empSupName = page.locator("(//input[@placeholder='Type for hints...'])[2]")
        this.empJobTiles = page.locator("(//i[@class='oxd-icon bi-caret-down-fill oxd-select-text--arrow'])[3]")
        this.empSubUnit = page.locator("(//i[@class='oxd-icon bi-caret-down-fill oxd-select-text--arrow'])[4]")
        this.searchBtn = page.locator("//button[@type='submit']")

        // Dropdown options
        this.dropdownOptions = (option) =>
            page.getByText(option, { exact: true });

    }
    
    async Pimdetails(){
        await this.pimPagesbt.click();
    }

    async enterEmpName(name){
        await this.empName.fill(name)
    }

   async enterEmpId(value){
    await this.empId.fill(value)   
   }

 async enterEmpStauts(status){

          // Open custom dropdown
        await this.empstatusDropDown.click();

        // Select required option
        const option = this.dropdownOptions(status);

        await option.waitFor({ state: 'visible' });
        await option.click();
    }

 

 async enterEmpIncludes(){
    await this.empIncludes.click()
 }

 
 async enterEmpSupName(name){
        await this.empSupName.fill(name)
    }

async enterEmpJobTitle(status){
     // Open custom dropdown
        await this.empJobTiles.click();

        // Select required option
        const option = this.dropdownOptions(status);

        await option.waitFor({ state: 'visible' });
        await option.click();
}

async enterEmpSubUnits(status){
     // Open custom dropdown
        await this.empSubUnit.click();

        // Select required option
        const option = this.dropdownOptions(status);

        await option.waitFor({ state: 'visible' });
        await option.click();
}

async clickSearchBtn(){
    await this.searchBtn.click()
}

}

module.exports=PimPage;