# CaféStack — Multi-Tenant Café & Restaurant SaaS (Frontend Prototype)

Frontend-only prototype of a multi-tenant café/restaurant SaaS & POS platform. No backend — all data is mocked, but the architecture (services, types, feature flags) is structured so a real API can be dropped in later without touching the UI layer.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui (Radix) · Zustand · TanStack Query · React Router · Lucide icons · Recharts

## Running it

```bash
npm install
npm run dev
```

Open http://localhost:5173. It starts on a landing page that lets you enter either app:

- **Super Admin** (`/super-admin/*`) — manage all registered restaurants, toggle features per restaurant, view plans.
- **Restaurant App** (`/app/*`) — the day-to-day operator UI (POS, tables, kitchen, staff, etc.), scoped to the currently selected tenant.

## Multi-tenancy & feature flags

Three demo tenants ship out of the box (`src/mocks/tenants.ts`), each with a different feature configuration:

| | ABC Café | Royal Restaurant | Pizza House |
|---|---|---|---|
| Plan | Professional | Enterprise | Starter (trial) |
| Reservations, Queue, Staff, Attendance, Shifts | On | On | Off (staff only, no attendance/shifts) |
| Inventory, Payroll, Loyalty, QR/Online Ordering | Off | On | Partial (inventory + QR only) |

Switch tenants from the business switcher at the top of the sidebar inside the Restaurant App — navigation, dashboard widgets and every route re-render according to that tenant's `features` map, live, with no page reload.

From Super Admin → Restaurants → a restaurant's detail page, toggle any feature on/off; it updates the same in-memory store the Restaurant App reads from, so switching into that tenant reflects the change immediately.

The core mechanism lives in `src/lib/features.ts` (`isFeatureEnabled`, `getFeatureConfig`) and `src/components/common/FeatureGuard.tsx`. Feature keys are centrally defined in `src/config/featureCatalog.ts` — nothing in the UI branches on a tenant name or id.

## Project structure

```
src/
  app/            router, layouts (AppShell, SuperAdminShell), providers
  components/     ui/ (shadcn primitives), common/ (FeatureGuard, StatCard, Sidebar...)
  config/         feature catalog, navigation definitions
  features/       one folder per module (pos, kitchen, staff, payroll, super-admin/*...)
  services/       mock service layer, shaped like a future REST/GraphQL client
  mocks/          seed data for tenants, products, orders, staff, etc.
  stores/         zustand stores (tenant, auth, ui)
  types/          shared TypeScript types (Tenant, Order, Staff, Feature...)
```

## Notes

- All mutations (feature toggles, kitchen ticket status, payments) are in-memory only and reset on reload except tenant/feature state, which persists to `localStorage`.
- Not implemented yet, by design: real auth, a real backend, payments, printer/WhatsApp/SMS integration, payroll compliance calculations.
