import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://qa.testops.nforceone.ai/accounts/login/');
  

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/TestOps/);
  await page.getByPlaceholder("you@company.com").fill("kadambari.panda@nforceone.com")
  await page.locator("//button[@id='continueBtn']").click();
  await page.getByPlaceholder("Enter your password").fill("admin12345")
  await page.locator("//button[@id='submitBtn']").click();
  await page.waitForNavigation();
  await expect(page).toHaveTitle(/Dashboard/);
});