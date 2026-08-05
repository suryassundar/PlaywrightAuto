export class Registration{
    Gender_M
    Gender_F
    First_name
    Last_name
    Email
    Password1
    Password2
    RegisterButton
    ContinueButton

    constructor (page)
    {
        this.Gender_M = page.locator('[id="gender-male"]')
        this.Gender_F = page.locator('[id="gender-female"]')
        this.First_name = page.locator('[id="FirstName"]')
        this.Last_name = page.locator('[id="LastName"]')
        this.Email = page.locator('[id="Email"]')
        this.Password1 = page.locator('[id="Password"]')
        this.Password2 = page.locator('[id="ConfirmPassword"]')
        this.RegisterButton = page.locator('[id="register-button"]')
        this.ContinueButton =page.locator('[class="button-1 register-continue-button"]')
    
        }
     async enterGender_M()
    {
        await this.Gender_M.check()
    }
    async enterGender_F()
    {
        await this.Gender_F.check()
    }
    async enterFirstName(nameF)
    {
        await this.First_name.fill(nameF)
    }
   async enterLastName(nameL)
   {
        await this.Last_name.fill(nameL)
   }
   async enterEmail(emailAdd)
   {
    await this.Email.fill(emailAdd)
   }
   async enterPassword(PasswordText1, PasswordText2)
   {
    await this.Password1.fill(PasswordText1)
    await this.Password2.fill(PasswordText2)
   }
   async RegisterButtonClick()
   {
    await this.RegisterButton.click()
   }
   async ContinueButtonClick()
   {
    await this.ContinueButton.click()
   }
}