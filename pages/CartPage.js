export class CartPage {
    constructor(page) {
        this.page = page;
        this.shoppingCartLink = page.getByRole('link', { name: 'Shopping cart', exact: true });
        this.emptyCartButton = page.getByRole('button', { name: 'Empty cart' });
        this.updateCartButton = page.locator('input[name="updatecart"]');
        this.continueShoppingButton = page.locator('input[value="Continue shopping"]');
        this.removeItemButtons = page.locator('input[value="Remove"]');
        this.cartMessage = page.locator('.order-summary-content');
        this.searchBox = page.locator('#small-searchterms');
        this.searchButton = page.locator('input.button-1.search-box-button');
        this.productTitleLink = page.locator('h2.product-title a');
        this.quantityInput = page.locator('input[name^="itemquantity"]').first();
    }

    async openCart() {
        await this.shoppingCartLink.click();
    }

    async searchProduct(keyword) {
        await this.searchBox.fill(keyword);
        await this.searchButton.click();
    }

    async openProduct(productName) {
        await this.productTitleLink.filter({ hasText: productName }).click();
    }

    async addCurrentProductToCart(productId) {
        const addToCartButton = productId
            ? this.page.locator(`#add-to-cart-button-${productId}`)
            : this.page.locator('input.button-1.add-to-cart-button').first();

        await addToCartButton.waitFor({ state: 'visible' });
        await addToCartButton.click();
    }

    async updateQuantity(quantity) {
        await this.quantityInput.waitFor({ state: 'visible' });
        await this.quantityInput.fill(String(quantity));
        await this.updateCartButton.click();
    }

    async removeProduct() {
        await this.removeItemButtons.first().click();
    }

    async emptyCart() {
        //await this.emptyCartButton.click();
        //await this.quantityInput.waitFor({ state: 'visible' });
        await this.quantityInput.fill(String(quantity));
        await this.updateCartButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }

    async getSubtotalText() {
        return this.page.locator('.product-price').first().textContent();
    }
}
