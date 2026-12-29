import { type Locator, type Page } from '@playwright/test';

export interface Customer {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  ssn: string;
  username: string;
  password: string;
}

export class RegistrationPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly street: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zipCode: Locator;
  readonly phone: Locator;
  readonly ssn: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly registerButton: Locator;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.locator('[id="customer.firstName"]');
    this.lastName = page.locator('[id="customer.lastName"]');
    this.street = page.locator('[id="customer.address.street"]');
    this.city = page.locator('[id="customer.address.city"]');
    this.state = page.locator('[id="customer.address.state"]');
    this.zipCode = page.locator('[id="customer.address.zipCode"]');
    this.phone = page.locator('[id="customer.phoneNumber"]');
    this.ssn = page.locator('[id="customer.ssn"]');
    this.username = page.locator('[id="customer.username"]');
    this.password = page.locator('[id="customer.password"]');
    this.confirmPassword = page.locator('#repeatedPassword');
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.heading = page.locator('#rightPanel h1');
  }

  async goto() {
    await this.page.goto('register.htm');
  }

  async fillForm(customer: Customer, confirmPassword = customer.password) {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.street.fill(customer.street);
    await this.city.fill(customer.city);
    await this.state.fill(customer.state);
    await this.zipCode.fill(customer.zipCode);
    await this.phone.fill(customer.phone);
    await this.ssn.fill(customer.ssn);
    await this.username.fill(customer.username);
    await this.password.fill(customer.password);
    await this.confirmPassword.fill(confirmPassword);
  }

  async register(customer: Customer, confirmPassword = customer.password) {
    await this.fillForm(customer, confirmPassword);
    await this.registerButton.click();
  }
}
