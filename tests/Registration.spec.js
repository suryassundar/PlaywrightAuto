import {expect, test} from '@playwright/test'
import {Registration} from '../pages/Registartion.js'
import jsonData from '../testdata/Registartion.json'
import fs from 'fs'

test('1. Verification of Registration form ', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/register")
    const First_nameJ = jsonData[0].First_name
    const Last_nameJ = jsonData[0].Last_name
    const PasswordJ = jsonData[0].Password
    const PasswordCJ = jsonData[0].PasswordC
    const EmailJ = `suryassundartest6+${Date.now()}@gmail.com`
    jsonData[0].Email = EmailJ;

    fs.writeFileSync('./testdata/Registartion.json',JSON.stringify(jsonData, null, 2));   
    
    const Reg = new Registration(page)
    await Reg.enterGender_F()
    await Reg.enterFirstName(First_nameJ)
    await Reg.enterLastName(Last_nameJ)
    await Reg.enterEmail(EmailJ)
    await Reg.enterPassword(PasswordJ,PasswordCJ)
    await Reg.RegisterButtonClick()
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/registerresult/1")
    await Reg.ContinueButtonClick()
})

test('2. Verification of registartion form with emailID of existing user', async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/register")
    const First_name2 = jsonData[0].First_name
    const Last_name2 = jsonData[0].Last_name
    const Email2 = jsonData[0].Email
    const Password2 = jsonData[0].Password
    const PasswordC2 = jsonData[0].PasswordC

    const Reg2 = new Registration(page)
    await Reg2.enterGender_F()
    await Reg2.enterFirstName(First_name2)
    await Reg2.enterLastName(Last_name2)
    await Reg2.enterEmail(Email2)
    await Reg2.enterPassword(Password2,PasswordC2)
    await Reg2.RegisterButtonClick()
    await expect(page.getByText("The specified email already exists")).toBeVisible();
})