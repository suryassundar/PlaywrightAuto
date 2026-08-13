import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import cartData from '../testdata/cartData.json';

const baseUrl = 'https://demowebshop.tricentis.com/';

async function addLaptopToCart(page) {
    const cartPage = new CartPage(page);
    await page.goto(baseUrl);
    await cartPage.searchProduct(cartData.laptop.searchKeyword);
    await cartPage.openProduct(cartData.laptop.productName);
    await cartPage.addCurrentProductToCart(31);
}

test('Add one product to cart', async ({ page }) => {
    await addLaptopToCart(page);
    await expect(page.locator('.bar-notification.success .content')).toContainText('The product has been added to your');
    await expect(page.locator('.bar-notification.success .content')).toContainText('shopping cart');
});

test('Add multiple products', async ({ page }) => {
    await addLaptopToCart(page);
    await page.goto(baseUrl);
    const cartPage = new CartPage(page);
    await cartPage.searchProduct(cartData.computer.searchKeyword);
    await cartPage.openProduct(cartData.computer.productName);
    await cartPage.addCurrentProductToCart(72);

    await expect(page.locator('.bar-notification.success .content')).toContainText('The product has been added to your');
    await expect(page.locator('.bar-notification.success .content')).toContainText('shopping cart');
});

test('Update quantity', async ({ page }) => {
    const cartPage = new CartPage(page);
    await addLaptopToCart(page);
    await cartPage.openCart();

    //const quantityInput = page.locator('input[name^="itemquantity"]').first();
    //await expect(quantityInput).toBeVisible();

    await cartPage.updateQuantity(2);
    await expect(page.locator('input[name^="itemquantity"]').first()).toHaveValue('2');
});

test.skip('Remove product', async ({ page }) => {
    const cartPage = new CartPage(page);
    await addLaptopToCart(page);
    await cartPage.openCart();
    await cartPage.removeProduct();

    await expect(page.locator('.page-body')).toContainText('Your Shopping Cart is empty');
});

test('Empty cart', async ({ page }) => {
    const cartPage = new CartPage(page);
    await addLaptopToCart(page);
    await cartPage.openCart();
    await cartPage.updateQuantity(0);
    //await expect(page.locator('input[name^="itemquantity"]').first()).toHaveValue('2');
    //await cartPage.emptyCart();

    await expect(page.getByText('Your Shopping Cart is empty!')).toBeVisible();
});

test('Continue shopping', async ({ page }) => {
    const cartPage = new CartPage(page);
    await addLaptopToCart(page);
    await cartPage.openCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL('https://demowebshop.tricentis.com/search');
});

test.skip('Verify subtotal updates correctly', async ({ page }) => {
    const cartPage = new CartPage(page);
    await addLaptopToCart(page);
    await cartPage.openCart();
    const subtotalText = await cartPage.getSubtotalText();

    await expect(page.locator('.cart-total')).toContainText('Subtotal');
    await expect(page.locator('.cart-total')).toContainText(subtotalText.trim());
});
