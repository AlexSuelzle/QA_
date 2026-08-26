import { Page } from '@playwright/test';
import { loginConfig } from './loginCredentials.js';
import { generateRandomString, getRandomInt } from './random.js';

export async function login(page: Page) {
  await page.goto(loginConfig.url);
  await page.getByRole('textbox', { name: 'E-Mail*' }).fill(loginConfig.email);
  await page.getByRole('textbox', { name: 'Passwort*' }).fill(loginConfig.password);
  await page.getByRole('button', { name: 'Anmelden' }).click();
  // Wait for navigation or check if logged in
  await page.waitForSelector('text=FineTrading');
}

export async function selectFirstBusinessPartnerOption(page: Page, searchTerm: string) {
  const businessPartnerCombobox = page.getByRole('combobox', { name: 'Geschäftspartner auswählen' });

  await businessPartnerCombobox.click();
  await businessPartnerCombobox.fill(searchTerm);
  await page.getByRole('option').first().click();
}

export { generateRandomString };

export function generateRandomNumber(min: number = 1, max: number = 100): number {
  return getRandomInt(min, max);
}
