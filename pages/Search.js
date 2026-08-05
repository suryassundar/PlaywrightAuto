export class Search{
    searchBar
    searchButton
    constructor(page){
        this.searchBar = page.locator('[id="small-searchterms"]')
        this.searchButton = page.locator('[class="button-1 search-box-button"]')
    }
    async searchBarValue(Serachkeyword)
    {
        await this.searchBar.fill(Serachkeyword)
    }
    async serachButtonClick()
    {
        await this.searchButton.click()
    }
}
