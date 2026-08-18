import type { AppUser } from "@/types";

export const CURRENT_SUPER_ADMIN: AppUser = {
  id: "u-super-1",
  tenantId: null,
  name: "Platform Admin",
  email: "admin@platform.io",
  role: "super-admin",
  avatarInitial: "PA",
  active: true,
};

export const CURRENT_TENANT_USER: AppUser = {
  id: "u-owner-abc",
  tenantId: "t-abc-cafe",
  name: "Rahul Sharma",
  email: "rahul@abccafe.com",
  role: "owner",
  avatarInitial: "RS",
  active: true,
};
