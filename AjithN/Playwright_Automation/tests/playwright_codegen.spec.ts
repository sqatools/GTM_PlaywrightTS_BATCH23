import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://sqatools.in/');
  await page.getByRole('link', { name: 'Practice', exact: true }).click();
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Dummy E-commerce Website' }).click();
  await page.getByTestId('account-button').click();
  await page.getByTestId('menu-login').click();
  await page.getByTestId('login-username').click();
  await page.getByTestId('login-username').fill('testuser');
  await page.getByTestId('login-password').click();
  await page.getByTestId('login-password').fill('Test@123');
  await page.getByTestId('login-button').click();
  await page.getByTestId('add-to-cart-EL-021').click();
  await page.locator('article:nth-child(2) > a').click();
  await page.getByTestId('pdp-add-to-cart').click();
  await page.getByTestId('pdp-buy-now').click();
  await page.getByTestId('step-continue').click();
  await page.getByTestId('step-continue').click();
});await page.getByRole('button', { name: 'Close' }).click();
await page.getByRole('link', { name: 'Dummy E-commerce Website' }).click();
await page.locator('article:nth-child(2) > a').click();
await page.getByText('Home › Electronics › Kids SmartwatchPixelPeakKids Smartwatch4.6 ★3,960 ratings₹').click();