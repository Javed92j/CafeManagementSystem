import { ATTENDANCE_BY_TENANT, SHIFTS_BY_TENANT, STAFF_BY_TENANT } from "@/mocks/staff";
import { mockDelay } from "./mockDelay";

export async function listStaff(tenantId: string) {
  return mockDelay(STAFF_BY_TENANT[tenantId] ?? []);
}

export async function listShifts(tenantId: string) {
  return mockDelay(SHIFTS_BY_TENANT[tenantId] ?? []);
}

export async function listAttendance(tenantId: string) {
  return mockDelay(ATTENDANCE_BY_TENANT[tenantId] ?? []);
}
