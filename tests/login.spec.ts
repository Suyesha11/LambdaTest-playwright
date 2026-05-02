import { test, expect } from '../src/fixtures/test-fixtures';

// Required env vars - see .env.example
const email = process.env.TEST_USER_EMAIL;
const password = process.env.TEST_USER_PASSWORD;

if (!email || !password) {
  throw new Error('TEST_USER_EMAIL and TEST_USER_PASSWORD must be set in .env file');
}

test.describe('User Login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('should successfully Login', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.fillLoginForm(email, password);
    await loginPage.submit();
    await expect(page).toHaveURL(/.*account\/account.*/);
    await expect(page.getByRole('heading', { name: 'My Account' })).toBeVisible();
  });
});
