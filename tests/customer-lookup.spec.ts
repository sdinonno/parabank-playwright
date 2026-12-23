import { expect, test } from '@playwright/test';
import { CustomerLookupPage } from '../pages/customer-lookup-page';
import { HomePage } from '../pages/home-page';
import { buildCustomer } from './support/customer';

test.describe('Forgot login info', () => {
  test('is reachable from the home page', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.forgotLoginLink.click();

    await expect(page).toHaveURL(/lookup\.htm/);
    await expect(new CustomerLookupPage(page).heading).toHaveText('Customer Lookup');
  });

  test('reports an unknown customer', async ({ page }) => {
    const lookupPage = new CustomerLookupPage(page);
    await lookupPage.goto();
    await lookupPage.find(buildCustomer({ ssn: '000-00-0000' }));

    await expect(lookupPage.result).toContainText('The customer information provided could not be found.');
  });
});
