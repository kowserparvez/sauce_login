// pages/cartPage.js
class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('.inventory_item_name');
    this.cartItemPrices = page.locator('.inventory_item_price');
    this.cartItemQty = page.locator('.cart_quantity');
    this.checkoutButton = page.locator('#checkout');
    this.continueShoppingButton = page.locator('#continue-shopping');
  }

  // Get ALL cart products data
  async getAllCartProducts() {
    const count = await this.cartItems.count();
    const cartProducts = [];

    for (let i = 0; i < count; i++) {
      const name = await this.cartItemNames.nth(i).textContent();
      const price = await this.cartItemPrices.nth(i).textContent();
      const qty = await this.cartItemQty.nth(i).textContent();

      cartProducts.push({
        name: name.trim(),
        price: price.trim(),
        quantity: qty.trim()
      });
    }
    return cartProducts;
  }

  async getCartCount() {
    return await this.cartItems.count();
  }

  async removeProduct(index) {
    await this.page.locator('button[id^="remove"]').nth(index).click();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };