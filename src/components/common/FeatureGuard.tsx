import type { ReactNode } from "react";
import type { FeatureKey } from "@/types";
import { useTenantStore } from "@/stores/tenantStore";
import { isFeatureEnabled } from "@/lib/features";
import { FeatureDisabledState } from "./EmptyState";

interface FeatureGuardProps {
  feature: FeatureKey;
  children: ReactNode;
  fallback?: ReactNode;
}

export function FeatureGuard({ feature, children, fallback }: FeatureGuardProps) {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const enabled = isFeatureEnabled(tenant, feature);

  if (!enabled) {
    return fallback !== undefined ? fallback : <FeatureDisabledState feature={feature} />;
  }

  return <>{children}</>;
}
