// tests/login.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login');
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