import { expect, test } from '@playwright/test';
import { RegistrationPage } from '../pages/registration-page';
import { buildCustomer } from './support/customer';

test.describe('Registration', () => {
  let registrationPage: RegistrationPage;

  test.beforeEach(async ({ page }) => {
    registrationPage = new RegistrationPage(page);
    await registrationPage.goto();
  });

  test('registers a new customer and logs in', async ({ page }) => {
    const customer = buildCustomer();

    await test.step('When I submit the form with valid data', async () => {
      await registrationPage.register(customer);
    });

    await test.step('Then my account is created and I am logged in', async () => {
      await expect(registrationPage.heading).toHaveText(`Welcome ${customer.username}`);
      await expect(page.getByText('Your account was created successfully. You are now logged in.')).toBeVisible();
      await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible();
    });
  });

  test('shows a required message for every mandatory field', async ({ page }) => {
    await registrationPage.registerButton.click();

    for (const message of [
      'First name is required.',
      'Last name is required.',
      'Address is required.',
      'City is required.',
      'State is required.',
      'Zip Code is required.',
      'Social Security Number is required.',
      'Username is required.',
      'Password is required.',
      'Password confirmation is required.',
    ]) {
      await expect(page.getByText(message)).toBeVisible();
    }
  });

  test('rejects a password confirmation that does not match', async ({ page }) => {
    await registrationPage.register(buildCustomer(), 'Different1!');

    await expect(page.getByText('Passwords did not match.')).toBeVisible();
    await expect(page).toHaveURL(/register\.htm/);
  });
});
