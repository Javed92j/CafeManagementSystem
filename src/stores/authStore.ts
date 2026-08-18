import { create } from "zustand";
import type { AppUser } from "@/types";
import { CURRENT_SUPER_ADMIN, CURRENT_TENANT_USER } from "@/mocks/users";

interface AuthState {
  currentUser: AppUser;
  isSuperAdmin: boolean;
  loginAsSuperAdmin: () => void;
  loginAsTenantUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  currentUser: CURRENT_TENANT_USER,
  isSuperAdmin: false,
  loginAsSuperAdmin: () => set({ currentUser: CURRENT_SUPER_ADMIN, isSuperAdmin: true }),
  loginAsTenantUser: () => set({ currentUser: CURRENT_TENANT_USER, isSuperAdmin: false }),
}));
