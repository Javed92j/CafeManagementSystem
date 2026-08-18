import { EXPENSES_BY_TENANT, INVENTORY_BY_TENANT, STOCK_MOVEMENTS_BY_TENANT } from "@/mocks/inventory";
import { mockDelay } from "./mockDelay";

export async function listInventory(tenantId: string) {
  return mockDelay(INVENTORY_BY_TENANT[tenantId] ?? []);
}

export async function listStockMovements(tenantId: string) {
  return mockDelay(STOCK_MOVEMENTS_BY_TENANT[tenantId] ?? []);
}

export async function listExpenses(tenantId: string) {
  return mockDelay(EXPENSES_BY_TENANT[tenantId] ?? []);
}
