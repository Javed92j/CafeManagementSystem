export type FeatureKey =
  | "pos"
  | "tables"
  | "kitchen"
  | "reservations"
  | "queue"
  | "customers"
  | "products"
  | "inventory"
  | "staff"
  | "attendance"
  | "shifts"
  | "payroll"
  | "loyalty"
  | "qrOrdering"
  | "onlineOrdering"
  | "advancedAnalytics"
  | "expenses"
  | "reports";

export interface ReservationsConfig {
  maxAdvanceDays: number;
  allowTableSelection: boolean;
  requireMobile: boolean;
}

export interface QueueConfig {
  whatsappNotification: boolean;
  smsNotification: boolean;
  maxQueueSize: number;
}

export interface LoyaltyConfig {
  pointsPerCurrency: number;
  redemptionRate: number;
}

export interface QrOrderingConfig {
  requireApprovalBeforeKitchen: boolean;
}

export interface PayrollConfig {
  payCycle: "monthly" | "weekly" | "biweekly";
  currency: string;
}

export interface InventoryConfig {
  lowStockThresholdPercent: number;
  autoDeductOnSale: boolean;
}

export interface FeatureConfigMap {
  reservations: ReservationsConfig;
  queue: QueueConfig;
  loyalty: LoyaltyConfig;
  qrOrdering: QrOrderingConfig;
  payroll: PayrollConfig;
  inventory: InventoryConfig;
}

export interface FeatureState<K extends FeatureKey = FeatureKey> {
  enabled: boolean;
  config?: K extends keyof FeatureConfigMap ? FeatureConfigMap[K] : undefined;
}

export type FeatureConfiguration = {
  [K in FeatureKey]: FeatureState<K>;
};

export interface FeatureCatalogEntry {
  key: FeatureKey;
  name: string;
  description: string;
  category: "core" | "operations" | "workforce" | "growth";
}
