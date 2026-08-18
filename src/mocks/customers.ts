import type { Customer } from "@/types";

export const CUSTOMERS_BY_TENANT: Record<string, Customer[]> = {
  "t-abc-cafe": [
    { id: "cus-1", tenantId: "t-abc-cafe", name: "Ananya Iyer", mobile: "+91 90000 11111", visits: 24, totalOrders: 24, totalSpend: 8640, lastVisit: "2026-08-17" },
    { id: "cus-2", tenantId: "t-abc-cafe", name: "Rohan Mehta", mobile: "+91 90000 22222", visits: 12, totalOrders: 14, totalSpend: 4320, lastVisit: "2026-08-15" },
    { id: "cus-3", tenantId: "t-abc-cafe", name: "Priya Desai", mobile: "+91 90000 33333", visits: 6, totalOrders: 6, totalSpend: 1980, lastVisit: "2026-08-10" },
    { id: "cus-4", tenantId: "t-abc-cafe", name: "Karan Malhotra", mobile: "+91 90000 44444", visits: 3, totalOrders: 3, totalSpend: 960, lastVisit: "2026-07-28" },
  ],
  "t-royal-restaurant": [
    { id: "cus-5", tenantId: "t-royal-restaurant", name: "Sanjay Kapoor", mobile: "+91 90111 22333", visits: 40, totalOrders: 40, totalSpend: 42800, lastVisit: "2026-08-17", loyaltyPoints: 4280 },
    { id: "cus-6", tenantId: "t-royal-restaurant", name: "Neha Reddy", mobile: "+91 90111 22334", visits: 18, totalOrders: 20, totalSpend: 19600, lastVisit: "2026-08-16", loyaltyPoints: 1960 },
    { id: "cus-7", tenantId: "t-royal-restaurant", name: "Vikram Singh", mobile: "+91 90111 22335", visits: 9, totalOrders: 9, totalSpend: 8100, lastVisit: "2026-08-05", loyaltyPoints: 810 },
  ],
  "t-pizza-house": [
    { id: "cus-8", tenantId: "t-pizza-house", name: "Aditi Bose", mobile: "+91 90222 33444", visits: 7, totalOrders: 9, totalSpend: 3200, lastVisit: "2026-08-14" },
    { id: "cus-9", tenantId: "t-pizza-house", name: "Farhan Khan", mobile: "+91 90222 33445", visits: 2, totalOrders: 2, totalSpend: 760, lastVisit: "2026-08-09" },
  ],
};
