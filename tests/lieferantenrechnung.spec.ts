import { test, expect } from '@playwright/test';
import { generateRandomString, login, selectFirstBusinessPartnerOption } from './helpers/auth.js';

test('Lieferantenrechnung Bearbeiten', async ({ page }) => {
  await login(page);

  // Navigate to FineTrading
  await page.getByRole('link', { name: 'FineTrading' }).click();

  // Navigate to Lieferantenrechnungen and interact
  await page.getByRole('link', { name: ' Lieferantenrechnungen' }).click();
  await page.locator('#fine_trading_incoming_invoice_ae23449a-796a-4637-a99d-720530d9cdad').getByRole('link', { name: 'Anzeigen' }).click();
  await page.getByRole('link', { name: 'Zu Kaufvertrag hinzufügen' }).click();
  await page.getByRole('button', { name: 'Abbrechen' }).click();

  // Edit the invoice
  await page.getByRole('link', { name: 'Ändern' }).click();
  await page.getByText('M88649: Kaffeeheimat GmbH⨯').click();
  await selectFirstBusinessPartnerOption(page, 'alexander sülzle');
  await page.getByRole('button', { name: 'Speichern' }).click();

  // More interactions
  await page.getByRole('link', { name: 'Zu Kaufvertrag hinzufügen' }).click();
  await page.getByRole('button', { name: 'Abbrechen' }).click();
  await page.getByRole('link', { name: 'Bearbeiten' }).click();
  await page.getByRole('link', { name: 'Zurück' }).click();
  await page.getByRole('link', { name: 'Lieferantenrechnungen', exact: true }).click();
});

test('Lieferantenrechnung mit neuem Geschäftspartner', async ({ page }) => {
  await login(page);

  // Navigate to FineTrading
  await page.getByRole('link', { name: 'FineTrading' }).click();

  // Navigate to Lieferantenrechnungen
  await page.getByRole('link', { name: ' Lieferantenrechnungen' }).click();
  await page.locator('#fine_trading_incoming_invoice_ae23449a-796a-4637-a99d-720530d9cdad').getByRole('link', { name: 'Anzeigen' }).click();

  // Edit the invoice with generated search
  await page.getByRole('link', { name: 'Ändern' }).click();
  await page.getByText('M88649: Kaffeeheimat GmbH⨯').click();
  const searchTerm = generateRandomString(5).toLowerCase();
  await page.getByRole('combobox', { name: 'Geschäftspartner auswählen' }).fill(searchTerm);
  // If no results, expect no options
  await expect(page.getByRole('option')).toHaveCount(0);
  await page.getByRole('button', { name: 'Abbrechen' }).click();
});

test('Lieferantenrechnung Abbrechen Bearbeitung', async ({ page }) => {
  await login(page);

  // Navigate to FineTrading
  await page.getByRole('link', { name: 'FineTrading' }).click();

  // Navigate to Lieferantenrechnungen
  await page.getByRole('link', { name: ' Lieferantenrechnungen' }).click();
  await page.locator('#fine_trading_incoming_invoice_ae23449a-796a-4637-a99d-720530d9cdad').getByRole('link', { name: 'Anzeigen' }).click();

  // Start editing and cancel
  await page.getByRole('link', { name: 'Ändern' }).click();
  await page.getByRole('button', { name: 'Abbrechen' }).click();

  // Verify back to view mode
  await expect(page.getByRole('link', { name: 'Ändern' })).toBeVisible();
});
