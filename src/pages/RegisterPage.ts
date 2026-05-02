import { Page, Locator, expect } from '@playwright/test';
import { UserData } from '../fixtures/user-data';

export class RegisterPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly telephone: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly newsletterYesRadio: Locator;
  readonly privacyPolicyCheck: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Register Account' });
    this.firstName = page.getByRole('textbox', { name: 'First Name' });
    this.lastName = page.getByRole('textbox', { name: 'Last Name' });
    this.email = page.getByRole('textbox', { name: 'E-Mail' });
    this.telephone = page.getByRole('textbox', { name: 'Telephone' });
    this.password = page.getByRole('textbox', { name: 'Password*' });
    this.confirmPassword = page.getByRole('textbox', { name: 'Password Confirm*' });
    this.newsletterYesRadio = page.getByText('Yes');
    this.privacyPolicyCheck = page.getByText('I have read and agree to the');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/index.php?route=account/register');
    await expect(this.heading).toBeVisible();
  }

  async fillRegistrationForm(userData: UserData): Promise<void> {
    await this.firstName.fill(userData.firstName);
    await this.lastName.fill(userData.lastName);
    await this.email.fill(userData.email);
    await this.telephone.fill(userData.phoneNumber);
    await this.password.fill(userData.password);
    await this.confirmPassword.fill(userData.password);
    await this.newsletterYesRadio.check();
    await this.privacyPolicyCheck.check();
  }

  async submit(): Promise<void> {
    await this.continueButton.click();
  }
}
