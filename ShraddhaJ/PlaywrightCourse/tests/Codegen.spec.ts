import { test, expect } from '@playwright/test';

test('navigates Playwright JSON tutorial', async ({ page }) => {
  await page.goto('https://sqatools.in/');
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'JavaScript', exact: true }).click();
  await page.getByRole('link', { name: 'What Is JavaScript?', exact: true }).click();

  const closeButton = page.getByRole('button', { name: 'Close' });
  if (await closeButton.isVisible()) {
    await closeButton.click();
  }

  const automationLink = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Automation', exact: true });
  await automationLink.hover();
  await page.getByRole('link', { name: 'Playwright Training Notes', exact: true }).click();
  await expect(page).toHaveURL(/playwright-training-notes/);
  await page.getByRole('link', { name: 'Read Test Data from JSON' }).click();
  await expect(page).toHaveURL(/playwright-read-data-from-json-file/);
});