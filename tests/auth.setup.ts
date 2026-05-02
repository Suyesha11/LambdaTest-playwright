import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

const authFile = '.auth/user.json';

const email = process.env.TEST_USER_EMAIL;
const password = process.env.TEST_USER_PASSWORD;

if (!email || !password) {
  throw new Error('TEST_USER_EMAIL and TEST_USER_PASSWORD must be set in .env file');
}

setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.fillLoginForm(email, password);
  await loginPage.submit();

  await expect(page).toHaveURL(/.*account\/account.*/);
  await expect(page.getByRole('heading', { name: 'My Account' })).toBeVisible();

  //Save the authenticated browser state to disk
  await page.context().storageState({ path: authFile });
});
