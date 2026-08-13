import {test,expect} from '@playwright/test'
import { home } from '../pages/home'
test("1. Verification of Home page", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/")
    const homeObj = new home(page)
    await expect(homeObj.TitleLoc).toBeVisible()
    await expect(homeObj.RegisterLoc).toBeVisible()
    await expect(homeObj.LoginLoc).toBeVisible()
    await expect(homeObj.CartLoc).toBeVisible()
    await expect(homeObj.WishlistLoc).toBeVisible()

    
})