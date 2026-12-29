import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://sqatools.in/');
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Automation Practice Page' }).click();
  await page.getByRole('textbox', { name: 'Date and time' }).fill('2026-12-28T23:37');
  await page.locator('section').filter({ hasText: 'Date and Time Pickers' }).click();
  await page.getByRole('textbox', { name: 'Date', exact: true }).fill('2026-12-23');
  await page.getByRole('button', { name: 'Upload a file' }).setInputFiles('raw_file.txt');
});