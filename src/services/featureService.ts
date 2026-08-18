import { FEATURE_CATALOG } from "@/config/featureCatalog";
import { useTenantStore } from "@/stores/tenantStore";
import { mockDelay } from "./mockDelay";

export async function listFeatureCatalog() {
  return mockDelay(FEATURE_CATALOG);
}

export async function getFeatureUsage() {
  const tenants = useTenantStore.getState().tenants;
  const usage = FEATURE_CATALOG.map((feature) => ({
    ...feature,
    enabledCount: tenants.filter((t) => t.features[feature.key]?.enabled).length,
    totalTenants: tenants.length,
  }));
  return mockDelay(usage);
}
