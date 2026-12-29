import { type Locator, type Page } from '@playwright/test';
import { type Customer } from './registration-page';

export class CustomerLookupPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly street: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zipCode: Locator;
  readonly ssn: Locator;
  readonly findButton: Locator;
  readonly heading: Locator;
  readonly result: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.locator('[id="firstName"]');
    this.lastName = page.locator('[id="lastName"]');
    this.street = page.locator('[id="address.street"]');
    this.city = page.locator('[id="address.city"]');
    this.state = page.locator('[id="address.state"]');
    this.zipCode = page.locator('[id="address.zipCode"]');
    this.ssn = page.locator('[id="ssn"]');
    this.findButton = page.getByRole('button', { name: 'Find My Login Info' });
    this.heading = page.locator('#rightPanel h1');
    this.result = page.locator('#rightPanel');
  }

  async goto() {
    await this.page.goto('lookup.htm');
  }

  async find(customer: Omit<Customer, 'phone' | 'username' | 'password'>) {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.street.fill(customer.street);
    await this.city.fill(customer.city);
    await this.state.fill(customer.state);
    await this.zipCode.fill(customer.zipCode);
    await this.ssn.fill(customer.ssn);
    await this.findButton.click();
  }
}
