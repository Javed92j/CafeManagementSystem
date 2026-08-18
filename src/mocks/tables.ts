import type { RestaurantTable } from "@/types";

function generateTables(tenantId: string, count: number, statuses: RestaurantTable["status"][], zones: string[]): RestaurantTable[] {
  return Array.from({ length: count }, (_, i) => {
    const status = statuses[i % statuses.length];
    return {
      id: `tbl-${tenantId}-${i + 1}`,
      tenantId,
      name: `T${i + 1}`,
      capacity: [2, 2, 4, 4, 6, 8][i % 6],
      zone: zones[i % zones.length],
      status,
      activeOrderId: status !== "available" ? `ord-${tenantId}-${i + 1}` : undefined,
      occupiedSince: status !== "available" ? "10:20 AM" : undefined,
    };
  });
}

export const TABLES_BY_TENANT: Record<string, RestaurantTable[]> = {
  "t-abc-cafe": generateTables(
    "t-abc-cafe",
    14,
    ["available", "pending", "available", "preparing", "served", "available", "partial"],
    ["Indoor", "Patio"],
  ),
  "t-royal-restaurant": generateTables(
    "t-royal-restaurant",
    22,
    ["available", "pending", "preparing", "served", "available", "partial", "available", "available"],
    ["Ground Floor", "Terrace", "Private Dining"],
  ),
  "t-pizza-house": generateTables(
    "t-pizza-house",
    10,
    ["available", "preparing", "available", "served", "available"],
    ["Main Hall"],
  ),
};
