import { test, expect } from '@playwright/test';

test.describe('Account page (authenticated)', () => {
  test('should display account dashboard', async ({ page }) => {
    await page.goto('/index.php?route=account/account');
    await expect(page.getByRole('heading', { name: 'My Account' })).toBeVisible();
  });
});
