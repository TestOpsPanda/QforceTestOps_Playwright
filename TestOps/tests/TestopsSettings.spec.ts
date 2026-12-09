import {test, expect} from '@playwright/test' ;


test('Settings_Tab Navigation' , async({page}) => {

    await page.goto('https://qa.testops.nforceone.ai/accounts/login/');


      // Expect a title "to contain" a substring.
      await expect(page).toHaveTitle(/TestOps/);
      await page.getByPlaceholder("you@company.com").fill("satyanarayan.muddaka@nforceone.com")
      await page.locator("//button[@id='continueBtn']").click();
      await page.getByPlaceholder("Enter your password").fill("admin12345");
      await page.locator("//button[@id='submitBtn']").click();
      await page.waitForNavigation();
        await page.locator("//a[@data-tooltip='Settings']").click();
        await page.waitForTimeout(2000);
         // Click Browser Extensions

         await page.getByRole('button', { name: 'Browser Extensions' }).click();
            await expect(
                    page.getByRole('heading', {
                name: 'QForce TestOps — Locator Inspector & Recorder'
                        })
                    ).toBeVisible();
    });