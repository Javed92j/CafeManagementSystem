import { PAYROLL_BY_TENANT } from "@/mocks/staff";
import { mockDelay } from "./mockDelay";

export async function listPayroll(tenantId: string) {
  return mockDelay(PAYROLL_BY_TENANT[tenantId] ?? []);
}
