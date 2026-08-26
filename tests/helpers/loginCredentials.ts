import { getRandomInt, generateRandomPassword } from './random.js';

export const loginConfig = {
  url: 'https://my.aifinyo.qa/sign_in',
  email: 'alexander.suelzle@aifinyo.de',
  password: 'F4xFf4kZZXJW6vL7dSWWeDRMMyIX',
};

export const expectedLoginOrigin = new URL(loginConfig.url).origin;
export const expectedLoginUrl = new RegExp(`^${expectedLoginOrigin.replaceAll('.', '\\.')}/`);

export function generateRandomEmail(): string {
  const localPart = `user${Date.now()}${getRandomInt(100, 999)}`;
  const domain = `example${getRandomInt(1, 99)}.com`;
  return `${localPart}@${domain}`;
}

export { generateRandomPassword };

export function getRandomInvalidLoginData(): { email: string; password: string } {
  const scenario = getRandomInt(0, 2);
  switch (scenario) {
    case 0:
      return { email: generateRandomEmail(), password: loginConfig.password };
    case 1:
      return { email: loginConfig.email, password: generateRandomPassword() };
    default:
      return { email: generateRandomEmail(), password: generateRandomPassword() };
  }
}

export function getRandomEmptyFieldLoginData(): { email: string; password: string } {
  const scenario = getRandomInt(0, 2);
  switch (scenario) {
    case 0:
      return { email: '', password: loginConfig.password };
    case 1:
      return { email: loginConfig.email, password: '' };
    default:
      return { email: '', password: '' };
  }
}
