// tests/login.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login');
const { ProductPage } = require('../pages/products.js');
const { CartPage } = require('../pages/cart.js');
const loginData = require('../test-data/login.json');

test('Login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto(loginData.url);
  await loginPage.login(loginData.validUser.username, loginData.validUser.password);

  // Verify login success - URL changed to inventory page
  await expect(page).toHaveURL(/inventory.html/);
});

test('Login with invalid credentials shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto(loginData.url);
  await loginPage.login(loginData.invalidUser.username, loginData.invalidUser.password);

  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Username and password do not match');


});

test.only('Product data should match Cart data', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  // 1. Login
  await loginPage.goto(loginData.url);
  await loginPage.login(loginData.validUser.username, loginData.validUser.password);

  // 2. Get product data from Product Page
  const allProducts = await productPage.getAllProducts();
  console.log('Products on Product Page:', allProducts);

  // Get first product before adding
  const firstProduct = await productPage.getProductByIndex(0);

  // 3. Add first product to cart
  await productPage.addFirstProductToCart();

  // 4. Go to Cart Page
  await productPage.goToCart();

  // 5. Get data from Cart Page
  const cartProducts = await cartPage.getAllCartProducts();
  console.log('Products in Cart:', cartProducts);

  // 6. Verify - Product Page data == Cart Page data
  expect(await cartPage.getCartCount()).toBe(1);
  expect(cartProducts[0].name).toBe(firstProduct.name);
  expect(cartProducts[0].price).toBe(firstProduct.price);
});