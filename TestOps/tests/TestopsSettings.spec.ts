import {test, expect} from '@playwright/test' ;

test.describe.configure({model : 'Serial'});

test('Test 1 -  Settings_Tab Navigation' , async({page}) => {

    await page.goto('https://qa.testops.nforceone.ai/accounts/login/');


      // Expect a title "to contain" a substring.
      await expect(page).toHaveTitle(/TestOps/);
      await page.getByPlaceholder("you@company.com").fill("satyanarayan.muddaka@nforceone.com")
      await page.locator("//button[@id='continueBtn']").click();
      await page.getByPlaceholder("Enter your password").fill("admin12345");
      await page.locator("//button[@id='submitBtn']").click();
      await page.waitForNavigation();
               await page.locator("//a[@data-tooltip='Settings']").scrollIntoViewIfNeeded();

        await page.locator("//a[@data-tooltip='Settings']").click();
        await page.waitForTimeout(2000);
         // Click Browser Extensions
            await expect(page.getByRole('heading', {
                name: 'Personal Preferences'
                        })
                    ).toBeVisible();
    });


test('Test 2 -Settings_Theme options & Display Density' , async({page}) => {

    await page.goto('https://qa.testops.nforceone.ai/accounts/login/');


      // Expect a title "to contain" a substring.
      await expect(page).toHaveTitle(/TestOps/);
      await page.getByPlaceholder("you@company.com").fill("satyanarayan.muddaka@nforceone.com")
      await page.locator("//button[@id='continueBtn']").click();
      await page.waitForTimeout(2000);
      await page.getByPlaceholder("Enter your password").fill("admin12345");
      await page.waitForTimeout(2000);
      await page.locator("//button[@id='submitBtn']").click();
        await page.waitForTimeout(2000);
         await page.locator("//a[@data-tooltip='Settings']").scrollIntoViewIfNeeded();
      await expect(page.locator("//a[@data-tooltip='Settings']")).toBeVisible({
          timeout: 15000
      });

   await page.locator("//a[@data-tooltip='Settings']").click();

        await page.waitForTimeout(2000);
         // Click Browser Extensions
            await expect(page.getByRole('heading', {
                name: 'Personal Preferences'
                        })).toBeVisible();

      await page.getByRole('button', { name:'Light'}).click
        await page.waitForTimeout(2000);
      const Dark = page.locator("//button[text()='Dark']");

      Dark.click();
        await page.waitForTimeout(2000);
      await expect(Dark).toBeChecked();

      const compact = page.locator("//button[text()='Compact']");

      await expect(compact).toBeChecked();
      await page.waitForTimeout(3000);

      page.locator("//button[text()='Comfortable']");

        await page.locator("//button[@title='Save your changes']").click();

        await page.waitForTimeout(3000);

    });