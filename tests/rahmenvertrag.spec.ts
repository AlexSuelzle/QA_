import { test, expect } from '@playwright/test';
import { login, generateRandomNumber, selectFirstBusinessPartnerOption } from './helpers/auth.js';

test('Rahmenvertrag anlegen', async ({ page }) => {
  await login(page);

  // Navigate to FineTrading -> Rahmenverträge -> Neu anlegen
  await page.getByRole('link', { name: 'FineTrading' }).click();
  await page.getByRole('link', { name: ' Rahmenverträge' }).click();
  await page.getByRole('link', { name: 'Neu anlegen' }).click();

  // Fill in the form with valid data
  // Choose a business partner and a rate plan template, then fill in the fees and other details
  const mNummern = ["M432643","M791314","M91296","M257058","M48788","M597786","M873981","M92173","M304760","M159719","M323571","M363025","M525634","M60175","M361782","M125227","M787205","M531839","M98738","M46752","M991754","M208284","M614896","M87025","M814473"];
  // Select a random M-Nummer from the list
  const randomM = mNummern[Math.floor(Math.random() * mNummern.length)];
  await page.getByRole('combobox', { name: 'Geschäftspartner auswählen' }).click();
  await page.getByRole('combobox', { name: 'Geschäftspartner auswählen' }).fill(randomM);
  // Wait for the options to load and select the one that matches the random M-Nummer
  await page.getByRole('option', { name: new RegExp(randomM) }).click();
  await page.getByLabel('Ratenplanvorlage').selectOption('b5308e72-785a-44df-937a-b5443d9176f6');
  
  // Fill in fees and other details
  // Generate a random Einrichtungsgebühr between 0,1 and 1000
  const randomEinrichtungsgebühr = (Math.floor(Math.random() * 1000) + 0.1).toString();
  await page.getByRole('spinbutton', { name: 'Einrichtungsgebühr in Prozent' }).click();
  await page.getByRole('spinbutton', { name: 'Einrichtungsgebühr in Prozent' }).fill(randomEinrichtungsgebühr);
  
  // Generate a random Transaktionsgebühr & Bereitstellung between 0,1 and 1000
  const randomGebühr = (Math.floor(Math.random() * 1000) + 0.1).toString();
  await page.getByRole('spinbutton', { name: 'Transaktionsgebühr' }).click();
  await page.getByRole('spinbutton', { name: 'Transaktionsgebühr' }).fill(randomGebühr);
  await page.getByRole('spinbutton', { name: 'Einrichtungsgebühr in Prozent' }).press('Tab');
  await page.getByRole('spinbutton', { name: 'Transaktionsgebühr' }).fill('100');
  await page.getByRole('spinbutton', { name: 'Transaktionsgebühr' }).press('Tab');
  await page.getByRole('spinbutton', { name: 'Monatliche Bereitstellungsgeb' }).fill((Number(randomGebühr) + 100).toString());
  await page.getByRole('spinbutton', { name: 'Monatliche Bereitstellungsgeb' }).press('Tab');

  // Generate a random Einkaufslinie between 5000 and 100000
  const randomEinkaufslinie = (Math.floor(Math.random() * 100000) + 5000).toString();
  await page.getByRole('spinbutton', { name: 'Einkaufslinie' }).fill(randomEinkaufslinie);
  await page.getByRole('spinbutton', { name: 'Einkaufslinie' }).press('Tab');

  // Fill in Vertragsbeginn with current date
  const today = new Date();
  const todayInputValue = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');
  await page.getByRole('textbox', { name: 'Vertragsbeginn' }).fill(todayInputValue);
  await page.getByRole('button', { name: ' Aus Stammdaten laden' }).click();
  await page.getByRole('textbox', { name: 'E-Mail-Adresse' }).click();
  //await page.getByRole('button', { name: 'Speichern & E-Mail versenden' }).click();
});

test('Rahmenvertrag mit negativen Werten', async ({ page }) => {
  await login(page);

  // Navigate to FineTrading
  await page.getByRole('link', { name: 'FineTrading' }).click();

  // Navigate to Rahmenverträge and edit a contract
  await page.getByRole('link', { name: ' Rahmenverträge' }).click();
  await page.locator('#fine_trading_frame_contract_bfc9d582-4b5d-4cb2-a8a5-3d7827f37372 > .text-end > .btn').click();
  await page.getByRole('link', { name: 'Vertrag ändern' }).click();

  // Try negative values
  await page.getByRole('spinbutton', { name: 'Einrichtungsgebühr in Prozent' }).fill('-1');
  await page.getByRole('spinbutton', { name: 'Transaktionsgebühr' }).fill('-10');
  await page.getByRole('button', { name: 'Speichern', exact: true }).click();

  // Expect validation error
  await expect(page.getByText('Werte müssen positiv sein')).toBeVisible();
});

test('Rahmenvertrag ohne Ratenplanvorlage', async ({ page }) => {
  await login(page);

  // Navigate to FineTrading
  await page.getByRole('link', { name: 'FineTrading' }).click();

  // Navigate to Rahmenverträge and edit a contract
  await page.getByRole('link', { name: ' Rahmenverträge' }).click();
  await page.locator('#fine_trading_frame_contract_bfc9d582-4b5d-4cb2-a8a5-3d7827f37372 > .text-end > .btn').click();
  await page.getByRole('link', { name: 'Vertrag ändern' }).click();

  // Clear selection and try to save
  await page.getByLabel('Ratenplanvorlage').selectOption('');
  await page.getByRole('button', { name: 'Speichern', exact: true }).click();

  // Expect validation error
  await expect(page.getByText('Ratenplanvorlage ist erforderlich')).toBeVisible();
});