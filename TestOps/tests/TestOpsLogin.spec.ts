import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://qa.testops.nforceone.ai/accounts/login/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/TestOps/);
});