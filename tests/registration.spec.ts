import { test, expect } from '../src/fixtures/test-fixtures';
import { generateUserData } from '../src/fixtures/user-data';

test.describe('User Registration', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('should register a new user with valid data', async ({ registerPage, page }) => {
    //Arrange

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
