import { expect, test } from './fixtures';

test.describe('Login', () => {
  test('logs in with valid credentials', async ({ page, homePage, registeredCustomer }) => {
    await test.step('When I log in with the right credentials', async () => {
      await homePage.goto();
      await homePage.login(registeredCustomer.username, registeredCustomer.password);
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
    test(`rejects login with ${name}`, async ({ page, homePage }) => {
      await homePage.login(username, password);

      await expect(homePage.errorMessage).toBeVisible();
      await expect(page).not.toHaveURL(/overview\.htm/);
    });
  }
});
