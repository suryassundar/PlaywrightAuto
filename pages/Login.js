export class Login{
    EmailLog
    PasswordLog
    LoginButton
    LogOutButton

    constructor(page){
        this.EmailLog = page.locator('[id="Email"]')
        this.PasswordLog = page.locator('[id="Password"]')
        this.LoginButton = page.locator('[class="button-1 login-button"]')
        this.LogOutButton = page.locator('[class="ico-logout"]')
    }
    async EmailFill(emailAdd)
    {
        await this.EmailLog.fill(emailAdd)
    }
    async PasswordFill(PasswordAdd)
     {
        await this.PasswordLog.fill(PasswordAdd)

     }
     async LoginButtonClick()
     {
        await this.LoginButton.click()
     }

     async logOutButtonClick()
     {
        await this.LogOutButton.click()
     }
}