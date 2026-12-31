import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://sqatools.in/dashboard/#mcq/js');
  await page.getByRole('link', { name: 'Automation Practice Page' }).click();
  await page.getByRole('textbox', { name: 'Enter username' }).click();
  await page.getByRole('textbox', { name: 'Enter username' }).fill('lokesh');
  await page.getByRole('textbox', { name: 'Enter password' }).click();
  await page.getByRole('textbox', { name: 'Enter password' }).fill('12345');
  await page.getByRole('textbox', { name: 'Address' }).click();
  await page.getByRole('textbox', { name: 'Address' }).fill('r address');
  await page.getByRole('textbox', { name: 'Address' }).click();
  await page.getByRole('textbox', { name: 'Address' }).fill('jamner');
  await page.getByText('Male', { exact: true }).click();
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Python' }).check();
  await page.getByLabel('Country').selectOption('india');
  await page.getByLabel('Skills').selectOption('Playwright');
  await page.getByRole('button', { name: 'Normal Button' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Confirm Alert' }).click();
  await page.getByRole('button', { name: 'Upload a file' }).setInputFiles('Lokesh_Tayade_QA_Test_Lead_Resume.docx');
  await page.getByRole('textbox', { name: 'Date', exact: true }).fill('2026-12-17');
  await page.getByRole('textbox', { name: 'Date and time' }).fill('2026-12-11T11:41');
  await page.locator('section').filter({ hasText: 'Date and Time Pickers' }).click();
});