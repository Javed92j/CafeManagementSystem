import { CUSTOMERS_BY_TENANT } from "@/mocks/customers";
import { mockDelay } from "./mockDelay";

export async function listCustomers(tenantId: string) {
  return mockDelay(CUSTOMERS_BY_TENANT[tenantId] ?? []);
}
