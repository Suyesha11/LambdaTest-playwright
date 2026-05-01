import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test.describe('User Registration', () => {
  test('Successful Registration with valid data', async ({ page }) => {
    //Landing on Registration page
    await page.goto('/index.php?route=account/register');
    await expect(page.getByRole('heading', { name: 'Register Account' })).toBeVisible();

    //Fill personal info
    const userData = {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      phoneNumber: faker.string.numeric(10),
      password: faker.internet.password({ length: 15 }),
    };
    await page.getByRole('textbox', { name: 'First Name' }).fill(userData.firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(userData.lastName);
    await page.getByRole('textbox', { name: 'E-Mail' }).fill(userData.email);
    await page.getByRole('textbox', { name: 'Telephone' }).fill(userData.phoneNumber);
    await page.getByRole('textbox', { name: 'Password*' }).fill(userData.password); //getByRole('textbox', { name: 'Password*' })
    await page.getByRole('textbox', { name: 'Password Confirm*' }).fill(userData.password); //getByRole('textbox', { name: 'Password Confirm*' })
    await page.getByText('Yes').check();
    await page.getByText('I have read and agree to the').check(); //getByText('I have read and agree to the')
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/.*account\/success.*/);
    await expect(page.locator('.page-title')).toBeVisible();
  });
});
