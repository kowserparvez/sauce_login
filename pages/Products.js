// pages/productPage.js
class ProductPage {
  constructor(page) {
    this.page = page;
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.productDescs = page.locator('.inventory_item_desc');
    this.addToCartButtons = page.locator('button[id^="add-to-cart"]');
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  // Get ALL products data as array of objects
  async getAllProducts() {
    const count = await this.productItems.count();
    const products = [];

    for (let i = 0; i < count; i++) {
      const name = await this.productNames.nth(i).textContent();
      const price = await this.productPrices.nth(i).textContent();
      const desc = await this.productDescs.nth(i).textContent();

      products.push({
        name: name.trim(),
        price: price.trim(),
        desc: desc.trim()
      });
    }
    return products;
  }

  // Get single product by index
  async getProductByIndex(index) {
    const name = await this.productNames.nth(index).textContent();
    const price = await this.productPrices.nth(index).textContent();
    return { name: name.trim(), price: price.trim() };
  }

  async addProductToCart(index) {
    await this.addToCartButtons.nth(index).click();
  }

  async addFirstProductToCart() {
    await this.addProductToCart(0);
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}

module.exports = { ProductPage };