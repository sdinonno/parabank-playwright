import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/home-page';
import { RegistrationPage } from '../pages/registration-page';
import { buildCustomer } from './support/customer';

test.describe('Login', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('logs in with valid credentials', async ({ page }) => {
    const customer = buildCustomer();

    await test.step('Given a registered customer who has logged out', async () => {
      await homePage.registerLink.click();
      await new RegistrationPage(page).register(customer);
      await homePage.logout();
    });

    await test.step('When I log in with the right credentials', async () => {
      await homePage.login(customer.username, customer.password);
    });

    await test.step('Then I see my accounts overview', async () => {
      await expect(page).toHaveURL(/overview\.htm/);
      await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();
    });
  });

  const invalidLogins = [
    { name: 'unknown user', username: 'no_such_user_qa', password: 'Passw0rd!' },
    { name: 'empty username and password', username: '', password: '' },
  ];

  for (const { name, username, password } of invalidLogins) {
    test(`rejects login with ${name}`, async ({ page }) => {
      await homePage.login(username, password);

      await expect(homePage.errorMessage).toBeVisible();
      await expect(page).not.toHaveURL(/overview\.htm/);
    });
  }
});
