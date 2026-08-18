import type { FeatureConfiguration } from "./feature";

export type PlanTier = "starter" | "professional" | "enterprise";
export type TenantStatus = "active" | "trial" | "inactive" | "suspended";
export type BusinessType = "cafe" | "restaurant" | "bakery" | "quick-service" | "bar";

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  businessType: BusinessType;
  ownerName: string;
  email: string;
  phone: string;
  plan: PlanTier;
  status: TenantStatus;
  logoInitial: string;
  brandColor: string;
  address: string;
  city: string;
  createdAt: string;
  trialEndsAt?: string;
  features: FeatureConfiguration;
  currency: string;
  timezone: string;
}

export type UserRole = "owner" | "manager" | "cashier" | "waiter" | "chef" | "super-admin";

export interface AppUser {
  id: string;
  tenantId: string | null;
  name: string;
  email: string;
  role: UserRole;
  avatarInitial: string;
  active: boolean;
}

export type TableStatus = "available" | "pending" | "preparing" | "partial" | "served" | "cancelled";

export interface RestaurantTable {
  id: string;
  tenantId: string;
  name: string;
  capacity: number;
  zone: string;
  status: TableStatus;
  activeOrderId?: string;
  occupiedSince?: string;
}

export interface Category {
  id: string;
  tenantId: string;
  name: string;
  sortOrder: number;
}

export interface Product {
  id: string;
  tenantId: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  available: boolean;
  isVeg: boolean;
  stockTracked: boolean;
  stockQty?: number;
  lowStockThreshold?: number;
  tags?: string[];
}

export type OrderStatus = "open" | "closed" | "cancelled";
export type KotStatus = "new" | "preparing" | "ready" | "served";
export type PaymentMethod = "cash" | "upi" | "card" | "other";

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  notes?: string;
}

export interface Kot {
  id: string;
  kotNumber: string;
  orderId: string;
  tableId?: string;
  items: OrderItem[];
  status: KotStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  tenantId: string;
  tableId?: string;
  customerId?: string;
  type: "dine-in" | "takeaway" | "delivery" | "qr";
  status: OrderStatus;
  kots: Kot[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod?: PaymentMethod;
  createdAt: string;
  closedAt?: string;
  servedBy?: string;
}

export interface Customer {
  id: string;
  tenantId: string;
  name: string;
  mobile: string;
  email?: string;
  visits: number;
  totalOrders: number;
  totalSpend: number;
  lastVisit: string;
  loyaltyPoints?: number;
}

export type ReservationStatus = "confirmed" | "pending" | "seated" | "completed" | "cancelled" | "no-show";

export interface Reservation {
  id: string;
  tenantId: string;
  customerName: string;
  mobile: string;
  date: string;
  startTime: string;
  endTime: string;
  guests: number;
  tableId?: string;
  status: ReservationStatus;
  notes?: string;
}

export type QueueStatus = "waiting" | "called" | "seated" | "skipped" | "cancelled";

export interface QueueToken {
  id: string;
  tenantId: string;
  tokenNumber: number;
  customerName: string;
  mobile: string;
  guests: number;
  status: QueueStatus;
  createdAt: string;
}

export type StaffStatus = "active" | "inactive" | "on-leave";

export interface StaffMember {
  id: string;
  tenantId: string;
  employeeId: string;
  name: string;
  role: string;
  mobile: string;
  email: string;
  joiningDate: string;
  status: StaffStatus;
  baseSalary: number;
  avatarInitial: string;
  shiftId?: string;
}

export type AttendanceStatus = "present" | "absent" | "leave" | "late" | "half-day";

export interface AttendanceRecord {
  id: string;
  tenantId: string;
  staffId: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  workingHours?: number;
  status: AttendanceStatus;
}

export interface Shift {
  id: string;
  tenantId: string;
  name: string;
  startTime: string;
  endTime: string;
  assignedStaffIds: string[];
}

export interface SalaryStructure {
  staffId: string;
  basicSalary: number;
  allowances: number;
  overtimeRate: number;
  bonus: number;
  deductions: number;
  advance: number;
}

export type PayrollStatus = "draft" | "processing" | "paid";

export interface PayrollRecord {
  id: string;
  tenantId: string;
  staffId: string;
  period: string;
  baseSalary: number;
  attendanceDays: number;
  overtime: number;
  bonus: number;
  deductions: number;
  advance: number;
  netSalary: number;
  status: PayrollStatus;
}

export interface InventoryItem {
  id: string;
  tenantId: string;
  name: string;
  unit: string;
  currentStock: number;
  lowStockThreshold: number;
  costPerUnit: number;
  supplier?: string;
}

export type StockMovementType = "purchase" | "sale-deduction" | "adjustment" | "wastage";

export interface StockMovement {
  id: string;
  tenantId: string;
  itemId: string;
  type: StockMovementType;
  quantity: number;
  date: string;
  note?: string;
}

export interface Expense {
  id: string;
  tenantId: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  paymentMethod: PaymentMethod;
}
