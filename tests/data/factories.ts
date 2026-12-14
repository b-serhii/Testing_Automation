import { Faker, en } from '@faker-js/faker';
export type Customer = { firstName: string; lastName: string; postalCode: string };
export function makeCustomer(overrides: Partial<Customer> = {}, seed = 100): Customer {
  const faker = new Faker({ locale: [en] });
  faker.seed(seed);
  return { firstName: faker.person.firstName(), lastName: faker.person.lastName(), postalCode: faker.location.zipCode('#####'), ...overrides };
}
