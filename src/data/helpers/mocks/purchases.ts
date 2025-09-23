import { faker } from "@faker-js/faker";
import type { SavePurchases } from "../../../domain/usecases/index.ts";

export function mockPurchases(): SavePurchases.Params[] {
  return [
    { id: faker.string.uuid(), date: faker.date.recent(), value: faker.number.int() },
    { id: faker.string.uuid(), date: faker.date.recent(), value: faker.number.int() }
  ]
}
