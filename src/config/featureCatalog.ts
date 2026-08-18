import type { FeatureCatalogEntry, FeatureConfiguration } from "@/types";

export const FEATURE_CATALOG: FeatureCatalogEntry[] = [
  { key: "pos", name: "POS", description: "Order management and checkout", category: "core" },
  { key: "tables", name: "Tables", description: "Table management and live table status", category: "core" },
  { key: "kitchen", name: "Kitchen", description: "KOT and kitchen preparation display", category: "core" },
  { key: "products", name: "Products", description: "Menu and product catalog", category: "core" },
  { key: "customers", name: "Customers", description: "Customer profiles and history", category: "core" },
  { key: "reports", name: "Reports", description: "Sales and operations reporting", category: "core" },
  { key: "reservations", name: "Reservations", description: "Table reservation booking", category: "operations" },
  { key: "queue", name: "Queue", description: "Walk-in waitlist and token queue", category: "operations" },
  { key: "inventory", name: "Inventory", description: "Stock and ingredient management", category: "operations" },
  { key: "expenses", name: "Expenses", description: "Daily operating expense tracking", category: "operations" },
  { key: "staff", name: "Staff Management", description: "Employee directory and roles", category: "workforce" },
  { key: "attendance", name: "Attendance", description: "Employee check-in/check-out tracking", category: "workforce" },
  { key: "shifts", name: "Shift Management", description: "Shift scheduling and assignment", category: "workforce" },
  { key: "payroll", name: "Payroll", description: "Salary structure and payroll processing", category: "workforce" },
  { key: "loyalty", name: "Loyalty", description: "Customer loyalty and rewards program", category: "growth" },
  { key: "qrOrdering", name: "QR Ordering", description: "Customer self-ordering via QR code", category: "growth" },
  { key: "onlineOrdering", name: "Online Ordering", description: "Website/app online order intake", category: "growth" },
  { key: "advancedAnalytics", name: "Advanced Analytics", description: "Deeper business intelligence and forecasting", category: "growth" },
];

export function buildFeatureConfiguration(
  overrides: Partial<Record<keyof FeatureConfiguration, boolean>>,
): FeatureConfiguration {
  const base = {} as Record<string, { enabled: boolean; config?: unknown }>;
  for (const entry of FEATURE_CATALOG) {
    base[entry.key] = { enabled: overrides[entry.key] ?? false };
  }
  base.reservations.config = { maxAdvanceDays: 30, allowTableSelection: true, requireMobile: true };
  base.queue.config = { whatsappNotification: true, smsNotification: false, maxQueueSize: 50 };
  base.loyalty.config = { pointsPerCurrency: 1, redemptionRate: 0.5 };
  base.qrOrdering.config = { requireApprovalBeforeKitchen: true };
  base.payroll.config = { payCycle: "monthly", currency: "INR" };
  base.inventory.config = { lowStockThresholdPercent: 20, autoDeductOnSale: true };
  return base as unknown as FeatureConfiguration;
}
