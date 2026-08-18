import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { AppShell } from "@/app/layouts/AppShell";
import { SuperAdminShell } from "@/app/layouts/SuperAdminShell";
import { PageLoader } from "@/components/feedback/PageLoader";

const Landing = lazy(() => import("@/features/auth/Landing"));

const SaDashboard = lazy(() => import("@/features/super-admin/dashboard/SaDashboardPage"));
const SaRestaurants = lazy(() => import("@/features/super-admin/restaurants/SaRestaurantsPage"));
const SaRestaurantDetail = lazy(() => import("@/features/super-admin/restaurants/SaRestaurantDetailPage"));
const SaFeatures = lazy(() => import("@/features/super-admin/features/SaFeaturesPage"));
const SaPlans = lazy(() => import("@/features/super-admin/plans/SaPlansPage"));
const SaSettings = lazy(() => import("@/features/super-admin/settings/SaSettingsPage"));

const AppDashboard = lazy(() => import("@/features/dashboard/DashboardPage"));
const TablesPage = lazy(() => import("@/features/tables/TablesPage"));
const PosPage = lazy(() => import("@/features/pos/PosPage"));
const KitchenPage = lazy(() => import("@/features/kitchen/KitchenPage"));
const BillingPage = lazy(() => import("@/features/billing/BillingPage"));
const ReservationsPage = lazy(() => import("@/features/reservations/ReservationsPage"));
const QueuePage = lazy(() => import("@/features/queue/QueuePage"));
const CustomersPage = lazy(() => import("@/features/customers/CustomersPage"));
const ProductsPage = lazy(() => import("@/features/products/ProductsPage"));
const ReportsPage = lazy(() => import("@/features/reports/ReportsPage"));
const StaffPage = lazy(() => import("@/features/staff/StaffPage"));
const AttendancePage = lazy(() => import("@/features/attendance/AttendancePage"));
const ShiftsPage = lazy(() => import("@/features/shifts/ShiftsPage"));
const PayrollPage = lazy(() => import("@/features/payroll/PayrollPage"));
const InventoryPage = lazy(() => import("@/features/inventory/InventoryPage"));
const ExpensesPage = lazy(() => import("@/features/expenses/ExpensesPage"));
const SettingsPage = lazy(() => import("@/features/settings/SettingsPage"));

function withSuspense(node: React.ReactNode) {
  return <Suspense fallback={<PageLoader />}>{node}</Suspense>;
}

const router = createBrowserRouter([
  { path: "/", element: withSuspense(<Landing />) },
  {
    path: "/super-admin",
    element: <SuperAdminShell />,
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: "dashboard", element: withSuspense(<SaDashboard />) },
      { path: "restaurants", element: withSuspense(<SaRestaurants />) },
      { path: "restaurants/:id", element: withSuspense(<SaRestaurantDetail />) },
      { path: "features", element: withSuspense(<SaFeatures />) },
      { path: "plans", element: withSuspense(<SaPlans />) },
      { path: "settings", element: withSuspense(<SaSettings />) },
    ],
  },
  {
    path: "/app",
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: "dashboard", element: withSuspense(<AppDashboard />) },
      { path: "tables", element: withSuspense(<TablesPage />) },
      { path: "pos", element: withSuspense(<PosPage />) },
      { path: "kitchen", element: withSuspense(<KitchenPage />) },
      { path: "billing/:orderId", element: withSuspense(<BillingPage />) },
      { path: "reservations", element: withSuspense(<ReservationsPage />) },
      { path: "queue", element: withSuspense(<QueuePage />) },
      { path: "customers", element: withSuspense(<CustomersPage />) },
      { path: "products", element: withSuspense(<ProductsPage />) },
      { path: "reports", element: withSuspense(<ReportsPage />) },
      { path: "staff", element: withSuspense(<StaffPage />) },
      { path: "attendance", element: withSuspense(<AttendancePage />) },
      { path: "shifts", element: withSuspense(<ShiftsPage />) },
      { path: "payroll", element: withSuspense(<PayrollPage />) },
      { path: "inventory", element: withSuspense(<InventoryPage />) },
      { path: "expenses", element: withSuspense(<ExpensesPage />) },
      { path: "settings", element: withSuspense(<SettingsPage />) },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
