import { Check, ChevronsUpDown, Store } from "lucide-react";
import { useState } from "react";
import { useTenantStore } from "@/stores/tenantStore";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function TenantSwitcher({ collapsed }: { collapsed?: boolean }) {
  const tenants = useTenantStore((s) => s.tenants);
  const currentTenant = useTenantStore((s) => s.getCurrentTenant());
  const setCurrentTenantId = useTenantStore((s) => s.setCurrentTenantId);
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "flex w-full items-center gap-2.5 rounded-lg border border-sidebar-border bg-sidebar-accent/60 px-2.5 py-2 text-left transition hover:bg-sidebar-accent",
            collapsed && "justify-center px-2",
          )}
        >
          <div
            className="flex size-8 shrink-0 items-center justify-center rounded-md text-xs font-semibold text-white"
            style={{ backgroundColor: currentTenant.brandColor }}
          >
            {currentTenant.logoInitial}
          </div>
          {!collapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-sidebar-foreground">{currentTenant.name}</p>
                <p className="truncate text-xs text-sidebar-foreground/60">{currentTenant.city}</p>
              </div>
              <ChevronsUpDown className="size-4 shrink-0 text-sidebar-foreground/50" />
            </>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Store className="size-3.5" /> Switch business
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {tenants.map((tenant) => (
          <DropdownMenuItem
            key={tenant.id}
            onClick={() => setCurrentTenantId(tenant.id)}
            className="gap-2.5"
          >
            <div
              className="flex size-7 shrink-0 items-center justify-center rounded-md text-[11px] font-semibold text-white"
              style={{ backgroundColor: tenant.brandColor }}
            >
              {tenant.logoInitial}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{tenant.name}</p>
              <p className="truncate text-xs text-muted-foreground capitalize">{tenant.businessType.replace("-", " ")}</p>
            </div>
            {tenant.id === currentTenant.id && <Check className="size-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
