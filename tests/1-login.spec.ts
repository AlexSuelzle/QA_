import { test, expect } from '@playwright/test';
import { login } from './helpers/auth.js';
import { loginConfig, getRandomEmptyFieldLoginData, getRandomInvalidLoginData, expectedLoginUrl } from './helpers/loginCredentials.js';

test('Login Test', async ({ page }) => {
  await login(page);
  // Additional assertions if needed
  await expect(page).toHaveURL(expectedLoginUrl);
});

test('Login mit ungültigen Zugangsdaten (zufällig)', async ({ page }) => {
  const credentials = getRandomInvalidLoginData();
  await page.goto(loginConfig.url);
  await page.getByRole('textbox', { name: 'E-Mail*' }).fill(credentials.email);
  await page.getByRole('textbox', { name: 'Passwort*' }).fill(credentials.password);
  await page.getByRole('button', { name: 'Anmelden' }).click();
  // Erwartung: Bleibt auf der Login-Seite
  await expect(page).toHaveURL(/sign_in/);
});

test('Login mit fehlenden Zugangsdaten (zufällig)', async ({ page }) => {
  const credentials = getRandomEmptyFieldLoginData();
  await page.goto(loginConfig.url);
  await page.getByRole('textbox', { name: 'E-Mail*' }).fill(credentials.email);
  await page.getByRole('textbox', { name: 'Passwort*' }).fill(credentials.password);
  await page.getByRole('button', { name: 'Anmelden' }).click();
  // Erwartung: Bleibt auf der Login-Seite
  await expect(page).toHaveURL(/sign_in/);
});