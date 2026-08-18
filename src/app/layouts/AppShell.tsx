import { Outlet, Link, useLocation } from "react-router-dom";
import { Menu, ShieldCheck, Search } from "lucide-react";
import { Sidebar } from "@/components/common/Sidebar";
import { MobileNav } from "@/components/common/MobileNav";
import { TenantSwitcher } from "@/components/common/TenantSwitcher";
import { UserMenu } from "@/components/common/UserMenu";
import { SaveIndicator } from "@/components/common/SaveIndicator";
import { APP_NAV } from "@/config/navigation";
import { useUiStore } from "@/stores/uiStore";
import { useTenantStore } from "@/stores/tenantStore";
import { useAuthStore } from "@/stores/authStore";
import { isFeatureEnabled } from "@/lib/features";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AppShell() {
  const { sidebarCollapsed, toggleSidebar, mobileNavOpen, setMobileNavOpen } = useUiStore();
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const loginAsSuperAdmin = useAuthStore((s) => s.loginAsSuperAdmin);
  const location = useLocation();

  const currentLabel = APP_NAV.find((item) => location.pathname.startsWith(item.path))?.label ?? "Dashboard";

  const navHeader = <TenantSwitcher collapsed={sidebarCollapsed} />;
  const navFooter = (
    <Link
      to="/super-admin/dashboard"
      onClick={loginAsSuperAdmin}
      className="flex items-center justify-center gap-2 rounded-lg border border-sidebar-border bg-sidebar-accent/40 px-2 py-2 text-xs font-medium text-sidebar-foreground/70 transition hover:bg-sidebar-accent hover:text-sidebar-foreground"
    >
      <ShieldCheck className="size-3.5" />
      {!sidebarCollapsed && "Super Admin"}
    </Link>
  );

  return (
    <div className="flex h-svh overflow-hidden bg-background">
      <Sidebar
        items={APP_NAV}
        header={navHeader}
        footer={navFooter}
        collapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebar}
        visibleCheck={(item) => !item.feature || isFeatureEnabled(tenant, item.feature)}
      />
      <MobileNav
        items={APP_NAV}
        header={navHeader}
        footer={navFooter}
        open={mobileNavOpen}
        onOpenChange={setMobileNavOpen}
        visibleCheck={(item) => !item.feature || isFeatureEnabled(tenant, item.feature)}
      />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-3 sm:px-5">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileNavOpen(true)}>
            <Menu className="size-5" />
          </Button>
          <h2 className="text-sm font-semibold text-foreground sm:text-base">{currentLabel}</h2>
          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search..." className="h-8 w-52 pl-8 text-sm" />
            </div>
            <SaveIndicator />
            <UserMenu />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
