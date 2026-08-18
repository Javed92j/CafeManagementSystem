import type { FeatureKey } from "@/types";
import {
  LayoutDashboard,
  Grid3x3,
  ShoppingCart,
  ChefHat,
  CalendarClock,
  Users2,
  Contact,
  Package,
  BarChart3,
  UserSquare2,
  ClipboardList,
  Clock4,
  Wallet,
  Boxes,
  Receipt,
  Settings,
  Building2,
  ToggleLeft,
  CreditCard,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
  feature?: FeatureKey;
}

export const APP_NAV: NavItem[] = [
  { label: "Dashboard", path: "/app/dashboard", icon: LayoutDashboard },
  { label: "Tables", path: "/app/tables", icon: Grid3x3, feature: "tables" },
  { label: "POS", path: "/app/pos", icon: ShoppingCart, feature: "pos" },
  { label: "Kitchen", path: "/app/kitchen", icon: ChefHat, feature: "kitchen" },
  { label: "Reservations", path: "/app/reservations", icon: CalendarClock, feature: "reservations" },
  { label: "Queue", path: "/app/queue", icon: Users2, feature: "queue" },
  { label: "Customers", path: "/app/customers", icon: Contact, feature: "customers" },
  { label: "Products", path: "/app/products", icon: Package, feature: "products" },
  { label: "Reports", path: "/app/reports", icon: BarChart3, feature: "reports" },
  { label: "Staff", path: "/app/staff", icon: UserSquare2, feature: "staff" },
  { label: "Attendance", path: "/app/attendance", icon: ClipboardList, feature: "attendance" },
  { label: "Shifts", path: "/app/shifts", icon: Clock4, feature: "shifts" },
  { label: "Payroll", path: "/app/payroll", icon: Wallet, feature: "payroll" },
  { label: "Inventory", path: "/app/inventory", icon: Boxes, feature: "inventory" },
  { label: "Expenses", path: "/app/expenses", icon: Receipt, feature: "expenses" },
  { label: "Settings", path: "/app/settings", icon: Settings },
];

export const SUPER_ADMIN_NAV: NavItem[] = [
  { label: "Dashboard", path: "/super-admin/dashboard", icon: LayoutDashboard },
  { label: "Restaurants", path: "/super-admin/restaurants", icon: Building2 },
  { label: "Feature Management", path: "/super-admin/features", icon: ToggleLeft },
  { label: "Plans", path: "/super-admin/plans", icon: CreditCard },
  { label: "Settings", path: "/super-admin/settings", icon: Settings },
];
