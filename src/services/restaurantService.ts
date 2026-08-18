import { useTenantStore } from "@/stores/tenantStore";
import { mockDelay } from "./mockDelay";

export async function listRestaurants() {
  return mockDelay(useTenantStore.getState().tenants);
}

export async function getRestaurant(id: string) {
  const tenant = useTenantStore.getState().tenants.find((t) => t.id === id);
  return mockDelay(tenant);
}
