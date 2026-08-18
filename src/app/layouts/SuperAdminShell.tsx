import { Outlet, Link, useLocation } from "react-router-dom";
import { Menu, Store } from "lucide-react";
import { Sidebar } from "@/components/common/Sidebar";
import { MobileNav } from "@/components/common/MobileNav";
import { UserMenu } from "@/components/common/UserMenu";
import { SUPER_ADMIN_NAV } from "@/config/navigation";
import { useUiStore } from "@/stores/uiStore";
import { useAuthStore } from "@/stores/authStore";
import { Button } from "@/components/ui/button";

function BrandHeader({ collapsed }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 px-1 py-1.5">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
        <Store className="size-4" />
      </div>
      {!collapsed && (
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-sidebar-foreground">CaféStack</p>
          <p className="truncate text-[11px] text-sidebar-foreground/60">Super Admin</p>
        </div>
      )}
    </div>
  );
}

export function SuperAdminShell() {
  const { sidebarCollapsed, toggleSidebar, mobileNavOpen, setMobileNavOpen } = useUiStore();
  const loginAsTenantUser = useAuthStore((s) => s.loginAsTenantUser);
  const location = useLocation();
  const currentLabel = SUPER_ADMIN_NAV.find((item) => location.pathname.startsWith(item.path))?.label ?? "Dashboard";

  const navHeader = <BrandHeader collapsed={sidebarCollapsed} />;
  const navFooter = (
    <Link
      to="/app/dashboard"
      onClick={loginAsTenantUser}
      className="flex items-center justify-center gap-2 rounded-lg border border-sidebar-border bg-sidebar-accent/40 px-2 py-2 text-xs font-medium text-sidebar-foreground/70 transition hover:bg-sidebar-accent hover:text-sidebar-foreground"
    >
      <Store className="size-3.5" />
      {!sidebarCollapsed && "Enter Restaurant App"}
    </Link>
  );

  return (
    <div className="flex h-svh overflow-hidden bg-background">
      <Sidebar
        items={SUPER_ADMIN_NAV}
        header={navHeader}
        footer={navFooter}
        collapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebar}
      />
      <MobileNav
        items={SUPER_ADMIN_NAV}
        header={navHeader}
        footer={navFooter}
        open={mobileNavOpen}
        onOpenChange={setMobileNavOpen}
      />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-3 sm:px-5">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileNavOpen(true)}>
            <Menu className="size-5" />
          </Button>
          <h2 className="text-sm font-semibold text-foreground sm:text-base">{currentLabel}</h2>
          <div className="ml-auto flex items-center gap-3">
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
