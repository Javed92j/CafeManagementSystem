import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FeatureKey, Tenant } from "@/types";
import { TENANTS } from "@/mocks/tenants";

interface TenantState {
  tenants: Tenant[];
  currentTenantId: string;
  setCurrentTenantId: (id: string) => void;
  getCurrentTenant: () => Tenant;
  toggleFeature: (tenantId: string, feature: FeatureKey, enabled: boolean) => void;
  updateTenantStatus: (tenantId: string, status: Tenant["status"]) => void;
}

export const useTenantStore = create<TenantState>()(
  persist(
    (set, get) => ({
      tenants: TENANTS,
      currentTenantId: TENANTS[0].id,
      setCurrentTenantId: (id) => set({ currentTenantId: id }),
      getCurrentTenant: () => {
        const state = get();
        return state.tenants.find((t) => t.id === state.currentTenantId) ?? state.tenants[0];
      },
      toggleFeature: (tenantId, feature, enabled) =>
        set((state) => ({
          tenants: state.tenants.map((t) =>
            t.id === tenantId
              ? { ...t, features: { ...t.features, [feature]: { ...t.features[feature], enabled } } }
              : t,
          ),
        })),
      updateTenantStatus: (tenantId, status) =>
        set((state) => ({
          tenants: state.tenants.map((t) => (t.id === tenantId ? { ...t, status } : t)),
        })),
    }),
    { name: "cms-tenant-store" },
  ),
);
