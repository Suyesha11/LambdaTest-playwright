import { test, expect } from '@playwright/test';
import { RegisterPage } from '../src/pages/RegisterPage';
import { generateUserData } from '../src/fixtures/user-data';

test.describe('User Registration', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('should register a new user with valid data', async ({ page }) => {
    //Arrange
    const registerPage = new RegisterPage(page);
    const userData = generateUserData();
    await registerPage.goto();

    //Act
    await registerPage.fillRegistrationForm(userData);
    await registerPage.submit();

    //Assert
    await expect(page).toHaveURL(/.*account\/success.*/);
    await expect(
      page.getByRole('heading', { name: 'Your Account Has Been Created!' }),
    ).toBeVisible();
  });
});
