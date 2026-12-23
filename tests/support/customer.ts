import { randomBytes } from 'node:crypto';
import { type Customer } from '../../pages/registration-page';

/** Builds a customer with a unique username, so tests never collide on the shared public site. */
export function buildCustomer(overrides: Partial<Customer> = {}): Customer {
  const suffix = randomBytes(4).toString('hex');
  return {
    firstName: 'Sofia',
    lastName: `Tester${suffix}`,
    street: '1 Test Street',
    city: 'Rome',
    state: 'RM',
    zipCode: '00100',
    phone: '5551234567',
    ssn: '123-45-6789',
    username: `qa_${suffix}`,
    password: 'Passw0rd!',
    ...overrides,
  };
}
