import { test, expect } from '@playwright/test';
import { login, generateRandomString, generateRandomNumber } from './helpers/auth.js';

test('Ratenplanvorlage erstellen', async ({ page }) => {
  await login(page);

  // Navigate to Ratenpläne
  await page.getByRole('link', { name: 'FineTrading' }).click();
  await page.getByRole('link', { name: ' Einstellungen' }).click();

  // Navigate to Verwalten of Ratenpläne > Neu anlegen
  await page.getByRole('link', { name: 'Verwalten' }).click();
  await page.getByRole('link', { name: 'Neu anlegen' }).click();

  // Fill in the form with valid data
  // Use current date for Bezeichnung to ensure uniqueness
  await page.getByRole('textbox', { name: 'Bezeichnung' }).click();
  const today = new Date().toLocaleDateString('de-DE');
  await page.getByRole('textbox', { name: 'Bezeichnung' }).fill(`Test Run ${today}`);
  // Generate a random Handelsmarge between 0.1 and 99.9
  await page.getByRole('spinbutton', { name: 'Handelsmarge' }).click();
  const randomHandelsmarge = (Math.random() * 99.8 + 0.1).toFixed(1);
  await page.getByRole('spinbutton', { name: 'Handelsmarge' }).fill(randomHandelsmarge);
  await page.getByRole('spinbutton', { name: 'Handelsmarge' }).press('Tab');
  // Generate a random Anzahl Raten between 1 and 100
  const randomAnzahlRaten = (Math.floor(Math.random() * 100) + 1).toString();
  await page.getByRole('spinbutton', { name: 'Anzahl Raten' }).fill(randomAnzahlRaten);
  await page.getByRole('spinbutton', { name: 'Anzahl Raten' }).press('Tab');
  // Generate a random Zahlungsziel between 1 and 360
  const randomZahlungsziel = (Math.floor(Math.random() * 359) + 1).toString();
  await page.getByRole('spinbutton', { name: 'Zahlungsziel (Tage)' }).fill(randomZahlungsziel);
  // Submit the form
  await page.getByRole('button', { name: 'Vorlage für Ratenplan' }).click();
  // Confirm creation
  await page.getByRole('heading', { name: 'Test Run' }).click();
});

test('Ratenplan aufrufen', async ({ page }) => {
  await login(page);

  // Navigate to Ratenpläne
  await page.getByRole('link', { name: 'FineTrading' }).click();
  await page.getByRole('link', { name: ' Einstellungen' }).click();

  // Navigate to Verwalten of Ratenpläne
  await page.getByRole('link', { name: 'Verwalten' }).click();
  const row = page.locator('tr').filter({ has: page.getByRole('cell', { name: 'Test Run' }) });
  await row.locator('.btn.btn-sm.btn-outline-primary').click();
  await page.getByRole('heading', { name: 'Test Run' }).click();
  await page.getByRole('link', { name: 'Zurück' }).click();
});

test('Ratenplan bearbeiten', async ({ page }) => {
  await login(page);

  // Navigate to Ratenpläne
  await page.getByRole('link', { name: 'FineTrading' }).click();
  await page.getByRole('link', { name: ' Einstellungen' }).click();

  // Navigate to Verwalten of Ratenpläne
  await page.getByRole('link', { name: 'Verwalten' }).click();
  const row = page.locator('tr').filter({ has: page.getByRole('cell', { name: 'Test Run' }) });
  await row.locator('.btn.btn-sm.btn-outline-secondary').click();
  // Edit the form
  await page.getByRole('spinbutton', { name: 'Handelsmarge' }).click();
  const randomHandelsmarge = (Math.random() * 99.8 + 0.1).toFixed(1);
  await page.getByRole('spinbutton', { name: 'Handelsmarge' }).fill(randomHandelsmarge);
  await page.getByRole('spinbutton', { name: 'Handelsmarge' }).press('Tab');
  // Generate a random Anzahl Raten between 1 and 100
  const randomAnzahlRaten = (Math.floor(Math.random() * 100) + 1).toString();
  await page.getByRole('spinbutton', { name: 'Anzahl Raten' }).fill(randomAnzahlRaten);
  await page.getByRole('spinbutton', { name: 'Anzahl Raten' }).press('Tab');
  // Generate a random Zahlungsziel between 1 and 360
  const randomZahlungsziel = (Math.floor(Math.random() * 359) + 1).toString();
  await page.getByRole('spinbutton', { name: 'Zahlungsziel (Tage)' }).fill(randomZahlungsziel);
  // Submit the form
  await page.getByRole('button', { name: 'Vorlage für Ratenplan' }).click();
  await page.getByRole('heading', { name: 'Test Run' }).click();
});

test('Ratenplan löschen', async ({ page }) => {
  await login(page);
  // Navigate to Ratenpläne
  await page.getByRole('link', { name: 'FineTrading' }).click();
  await page.getByRole('link', { name: ' Einstellungen' }).click();
  // Navigate to Verwalten of Ratenpläne
  await page.getByRole('link', { name: 'Verwalten' }).click();

 const row = page.locator('tr').filter({ has: page.getByRole('cell', { name: 'Test Run' }) });
 await row.locator('.btn.btn-sm.btn-outline-primary').click();
 page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Löschen' }).click();
  await page.goto('https://my.aifinyo.qa/fine-trading/settings/installment-plan-templates');
});


test('Ratenplanvorlage erstellen (Negativ)', async ({ page }) => {
  await login(page);

  await page.getByRole('link', { name: 'FineTrading' }).click();
  await page.getByRole('link', { name: ' Einstellungen' }).click();
  await page.getByRole('link', { name: 'Verwalten' }).click();
  await page.getByRole('link', { name: 'Neu anlegen' }).click();

  const today = new Date().toLocaleDateString('de-DE');

  const handelsmarge = (Math.random() * 99.8 + 0.1).toFixed(1);
  const anzahlRaten = (Math.floor(Math.random() * 100) + 1).toString();
  const zahlungsziel = (Math.floor(Math.random() * 359) + 1).toString();

  // Standard: alles ausfüllen
  await page.getByRole('textbox', { name: 'Bezeichnung' }).fill(`Test Run ${today}`);
  await page.getByRole('spinbutton', { name: 'Handelsmarge' }).fill(handelsmarge);
  await page.getByRole('spinbutton', { name: 'Anzahl Raten' }).fill(anzahlRaten);
  await page.getByRole('spinbutton', { name: 'Zahlungsziel (Tage)' }).fill(zahlungsziel);

  // Zufällig 1–n Felder leeren
  const fields = [
    page.getByRole('spinbutton', { name: 'Handelsmarge' }),
    page.getByRole('spinbutton', { name: 'Anzahl Raten' }),
    page.getByRole('spinbutton', { name: 'Zahlungsziel (Tage)' })
  ];

  const count = Math.floor(Math.random() * fields.length) + 1;
  const selected = fields.sort(() => 0.5 - Math.random()).slice(0, count);

  for (const f of selected) {
    await f.fill('');
  }

  // Submit
  await page.getByRole('button', { name: 'Vorlage für Ratenplan' }).click();

  // Erwartung: bleibt auf der Seite (kein erfolgreicher Submit)
  await expect(page).toHaveURL('https://my.aifinyo.qa/fine-trading/settings/installment-plan-templates/new');
});