import { QUEUE_BY_TENANT, RESERVATIONS_BY_TENANT } from "@/mocks/reservations";
import { mockDelay } from "./mockDelay";

export async function listReservations(tenantId: string) {
  return mockDelay(RESERVATIONS_BY_TENANT[tenantId] ?? []);
}

export async function listQueue(tenantId: string) {
  return mockDelay(QUEUE_BY_TENANT[tenantId] ?? []);
}
