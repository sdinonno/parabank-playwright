import { expect, test } from '@playwright/test';
import { CustomerLookupPage } from '../pages/customer-lookup-page';
import { HomePage } from '../pages/home-page';
import { RegistrationPage } from '../pages/registration-page';
import { buildCustomer } from './support/customer';

test.describe('Forgot login info', () => {
  test('is reachable from the home page', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.forgotLoginLink.click();

    await expect(page).toHaveURL(/lookup\.htm/);
    await expect(new CustomerLookupPage(page).heading).toHaveText('Customer Lookup');
  });

  test('recovers the credentials of a registered customer', async ({ page }) => {
    const customer = buildCustomer();

    await test.step('Given a registered customer who has logged out', async () => {
      await new HomePage(page).goto();
      await page.getByRole('link', { name: 'Register' }).click();
      await new RegistrationPage(page).register(customer);
      await new HomePage(page).logout();
    });

    await test.step('When I look up my login info with my personal data', async () => {
      const lookupPage = new CustomerLookupPage(page);
      await lookupPage.goto();
      await lookupPage.find(customer);
    });

    await test.step('Then I see my username and password', async () => {
      const panel = new CustomerLookupPage(page).result;
      await expect(panel).toContainText('Your login information was located successfully.');
      await expect(panel).toContainText(customer.username);
      await expect(panel).toContainText(customer.password);
    });
  });

  test('reports an unknown customer', async ({ page }) => {
    const lookupPage = new CustomerLookupPage(page);
    await lookupPage.goto();
    await lookupPage.find(buildCustomer({ ssn: '000-00-0000' }));

    await expect(lookupPage.result).toContainText('The customer information provided could not be found.');
  });
});
