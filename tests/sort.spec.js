import {test, expect} from '@playwright/test'
import { Search } from '../pages/Search'
import jsonData3 from '../testdata/SearchItems.json'
import jsonData4 from '../testdata/dummySearch.json'

test ("1. Search without login - existing product", async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    const search = new Search(page)
    const keyword = jsonData3[0].Keyword
    const Pname = jsonData3[0].productName
    console.log(keyword)
    await search.searchBarValue(keyword)
    await search.serachButtonClick()
    //await page.waitForTimeout(3000)
    //await expect(page.locator('[title="Show details for 14.1-inch Laptop"]')).toContainText(keyword);
    await expect(page.getByRole('link', { name: jsonData3[0].productName, exact: true })).toBeVisible();
})