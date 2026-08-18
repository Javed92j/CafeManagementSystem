import type { FeatureConfiguration, FeatureKey, Tenant } from "@/types";

export function isFeatureEnabled(tenant: Tenant | undefined, feature: FeatureKey): boolean {
  if (!tenant) return false;
  return tenant.features[feature]?.enabled ?? false;
}

export function getFeatureConfig<K extends FeatureKey>(
  tenant: Tenant | undefined,
  feature: K,
): FeatureConfiguration[K]["config"] | undefined {
  if (!tenant) return undefined;
  return tenant.features[feature]?.config;
}
