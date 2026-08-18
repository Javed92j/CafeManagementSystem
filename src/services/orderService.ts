import { ORDERS_BY_TENANT } from "@/mocks/orders";
import { TABLES_BY_TENANT } from "@/mocks/tables";
import { PRODUCTS_BY_TENANT, CATEGORIES_BY_TENANT } from "@/mocks/products";
import { mockDelay } from "./mockDelay";

export async function listOrders(tenantId: string) {
  return mockDelay(ORDERS_BY_TENANT[tenantId] ?? []);
}

export async function listTables(tenantId: string) {
  return mockDelay(TABLES_BY_TENANT[tenantId] ?? []);
}

export async function listProducts(tenantId: string) {
  return mockDelay(PRODUCTS_BY_TENANT[tenantId] ?? []);
}

export async function listCategories(tenantId: string) {
  return mockDelay(CATEGORIES_BY_TENANT[tenantId] ?? []);
}
