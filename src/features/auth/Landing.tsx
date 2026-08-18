import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Store } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useTenantStore } from "@/stores/tenantStore";
import { Button } from "@/components/ui/button";

export default function Landing() {
  const loginAsSuperAdmin = useAuthStore((s) => s.loginAsSuperAdmin);
  const loginAsTenantUser = useAuthStore((s) => s.loginAsTenantUser);
  const tenants = useTenantStore((s) => s.tenants);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-background px-4 py-12">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Store className="size-6" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">CaféStack</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">Multi-tenant café &amp; restaurant SaaS platform</p>
      </div>

      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
        <Link
          to="/super-admin/dashboard"
          onClick={loginAsSuperAdmin}
          className="group rounded-xl border border-border bg-card p-6 transition hover:border-primary/40 hover:shadow-sm"
        >
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <ShieldCheck className="size-5" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-foreground">Super Admin</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage all registered businesses, plans and platform-wide feature flags.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
            Enter platform <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
          </span>
        </Link>

        <Link
          to="/app/dashboard"
          onClick={loginAsTenantUser}
          className="group rounded-xl border border-border bg-card p-6 transition hover:border-primary/40 hover:shadow-sm"
        >
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Store className="size-5" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-foreground">Restaurant App</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Run day-to-day operations — POS, tables, kitchen, staff and more.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
            Enter as {tenants[0].name} <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>

      <p className="mt-10 max-w-md text-center text-xs text-muted-foreground">
        Demo build. Switch between {tenants.map((t) => t.name).join(", ")} from inside the restaurant app to see
        feature flags change the UI live.
      </p>
    </div>
  );
}
