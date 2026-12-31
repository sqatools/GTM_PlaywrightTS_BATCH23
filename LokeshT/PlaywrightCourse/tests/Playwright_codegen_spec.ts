import { test } from '@playwright/test'

test('test', async ({ page }) => {
  await page.goto('https://sqatools.in/automation-practice-page/');
  await page.getByRole('textbox', { name: 'Enter username' }).click();
  await page.getByRole('textbox', { name: 'Enter username' }).fill('lokesh');
  await page.getByRole('textbox', { name: 'Enter password' }).click();
  await page.getByRole('textbox', { name: 'Enter password' }).fill('123456');
  await page.getByRole('textbox', { name: 'Address' }).click();
  await page.locator('#content').click();
  await page.getByRole('textbox', { name: 'Address' }).fill('pune ');
  await page.getByText('Male', { exact: true }).click();
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Selenium' }).check();
  await page.getByLabel('Country').selectOption('india');
  await page.getByLabel('Skills').selectOption('Selenium');
  await page.getByRole('button', { name: 'Reset' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Confirm Alert' }).click();
  await page.getByRole('textbox', { name: 'Date', exact: true }).fill('2026-12-29');
});