import {chromium, expect, test} from '@playwright/test'
import { Login } from '../pages/Login'
import jsonData from '../testdata/Registartion.json'
import jsonData1 from '../testdata/not_Registered.json'
import { PassThrough } from 'node:stream'
test.fixme("Login page skip", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    const EmailL = jsonData[0].Email
    const PasswordL = jsonData[0].Password

    const log = new Login(page)
    await log.EmailFill(EmailL)
    await log.PasswordFill(PasswordL)
    await log.LoginButtonClick()
    await page.waitForTimeout(3000)
    await expect(page.getByRole('link', { name: EmailL })).toHaveText(EmailL);

})

test ("1. Verification of Login page", async()=>{
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const tab = await context.newPage()
    await tab.goto("https://demowebshop.tricentis.com/login")
    const EmailL = jsonData[0].Email
    const PasswordL = jsonData[0].Password

    const log = new Login(tab)
    await log.EmailFill(EmailL)
    await log.PasswordFill(PasswordL)
    await log.LoginButtonClick()
    await tab.context().storageState ({path: "session.json"})
    await tab.waitForTimeout(3000)
    await expect(tab.getByRole('link', { name: EmailL })).toHaveText(EmailL);

})

test ("2.verification of logout functionalities", async ()=>{
    const browser = await chromium.launch()
    const context = await browser.newContext({storageState: "session.json"})
    const tab = await context.newPage()
    const logout = new Login(tab)
    await tab.goto("https://demowebshop.tricentis.com/")
    await logout.logOutButtonClick()
})

test ("3. verification of login of a not registered user ", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    const EmailL = jsonData1[0].Email
    const PasswordL = jsonData1[0].Password

    const log = new Login(page)
    await log.EmailFill(EmailL)
    await log.PasswordFill(PasswordL)
    await log.LoginButtonClick()
    await page.waitForTimeout(3000)
    await expect(page.getByText("Login was unsuccessful. Please correct the errors and try again. No customer account found")).toBeVisible();
})
test ("4. verification of login with incorrect details ", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    const EmailL = jsonData[0].Email
    //const PasswordL = jsonData1[0].Password

    const log = new Login(page)
    await log.EmailFill(EmailL)
    await log.PasswordFill('wrongpass')
    await log.LoginButtonClick()
    await page.waitForTimeout(3000)
    await expect(page.getByText("Login was unsuccessful. Please correct the errors and try again. The credentials provided are incorrect")).toBeVisible();
})
