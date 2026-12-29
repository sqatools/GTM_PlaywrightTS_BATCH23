import {test} from '@playwright/test'

test('test', async ({ page }) => {
  await page.goto('https://sqatools.in/automation-practice-page/');
  await page.getByRole('textbox', { name: 'Enter username' }).click();
  await page.getByRole('textbox', { name: 'Enter username' }).fill('Rahul');
  await page.getByRole('textbox', { name: 'Enter username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Enter password' }).fill('Sharma');
  await page.getByRole('textbox', { name: 'Enter password' }).press('Tab');
  await page.getByRole('textbox', { name: 'Address' }).fill('Mumbai Enter address');
  await page.getByRole('textbox', { name: 'Address' }).clear()
  await page.getByRole('textbox', { name: 'Address' }).fill('Mumbai BKC');
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Java' }).check();
  await page.getByLabel('Country').selectOption('india');
  await page.getByLabel('Skills').selectOption('Selenium');
  await page.getByLabel('Skills').selectOption(['Selenium', 'Playwright']);
  await page.getByLabel('Skills').selectOption(['Selenium', 'Playwright', 'API Testing']);
  await page.getByRole('textbox', { name: 'Date', exact: true }).fill('2026-12-21');
  await page.getByRole('textbox', { name: 'Time', exact: true }).fill('21:25');
  await page.locator('section').filter({ hasText: 'Date and Time Pickers' }).click();
});