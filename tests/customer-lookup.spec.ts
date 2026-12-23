import { CustomerLookupPage } from '../pages/customer-lookup-page';
import { expect, test } from './fixtures';

test.describe('Forgot login info', () => {
  test('is reachable from the home page', async ({ page, homePage }) => {
    await homePage.forgotLoginLink.click();

    await expect(page).toHaveURL(/lookup\.htm/);
    await expect(new CustomerLookupPage(page).heading).toHaveText('Customer Lookup');
  });

  test('reports an unknown customer', async ({ customerLookupPage, customer }) => {
    await customerLookupPage.find({ ...customer, ssn: '000-00-0000' });

    await expect(customerLookupPage.result).toContainText('The customer information provided could not be found.');
  });
});
