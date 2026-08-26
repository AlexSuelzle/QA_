import { test, expect } from '@playwright/test';
import { login } from './helpers/auth.js';

test('Navigation zu Kaufverträgen', async ({ page }) => {
  await login(page);

  // Navigate to FineTrading
  await page.getByRole('link', { name: 'FineTrading' }).click();

  // Navigate to Kaufverträge
  await page.getByRole('link', { name: ' Kaufverträge' }).click();
  // Additional assertions if needed
  await expect(page.getByRole('link', { name: ' Kaufverträge' })).toBeVisible();
});

test('Navigation zurück von Kaufverträgen', async ({ page }) => {
  await login(page);

  // Navigate to FineTrading
  await page.getByRole('link', { name: 'FineTrading' }).click();

  // Navigate to Kaufverträge
  await page.getByRole('link', { name: ' Kaufverträge' }).click();

  // Navigate back
  await page.goBack();

  // Verify back to FineTrading dashboard
  await expect(page.getByRole('link', { name: ' Kaufverträge' })).toBeVisible();
});

test('Kaufverträge Seite laden', async ({ page }) => {
  await login(page);

  // Navigate to FineTrading
  await page.getByRole('link', { name: 'FineTrading' }).click();

  // Navigate to Kaufverträge
  await page.getByRole('link', { name: ' Kaufverträge' }).click();
});