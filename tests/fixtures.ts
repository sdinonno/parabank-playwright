import { test as base } from '@playwright/test';
import { CustomerLookupPage } from '../pages/customer-lookup-page';
import { HomePage } from '../pages/home-page';
import { type Customer, RegistrationPage } from '../pages/registration-page';
import { buildCustomer } from './support/customer';

type Fixtures = {
  homePage: HomePage;
  registrationPage: RegistrationPage;
  customerLookupPage: CustomerLookupPage;
  /** A new customer with a unique username that is not registered yet. */
  customer: Customer;
  /** A customer that is already registered; the session is logged out afterwards. */
  registeredCustomer: Customer;
};

/**
 * Page fixtures open their page before the test starts, so specs only declare what they need.
 * Every customer is unique, which keeps tests independent on the shared demo site.
 */
export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await use(homePage);
  },
  registrationPage: async ({ page }, use) => {
    const registrationPage = new RegistrationPage(page);
    await registrationPage.goto();
    await use(registrationPage);
  },
  customerLookupPage: async ({ page }, use) => {
    const customerLookupPage = new CustomerLookupPage(page);
    await customerLookupPage.goto();
    await use(customerLookupPage);
  },
  customer: async ({}, use) => {
    await use(buildCustomer());
  },
  registeredCustomer: async ({ page, customer }, use) => {
    const registrationPage = new RegistrationPage(page);
    await registrationPage.goto();
    await registrationPage.register(customer);
    await new HomePage(page).logout();
    await use(customer);
  },
});

export { expect } from '@playwright/test';
