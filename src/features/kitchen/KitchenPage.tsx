import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Flame } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listOrders, listTables } from "@/services/orderService";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Kot, KotStatus } from "@/types";
import { cn } from "@/lib/utils";

const COLUMNS: { key: KotStatus; label: string }[] = [
  { key: "new", label: "New" },
  { key: "preparing", label: "Preparing" },
  { key: "ready", label: "Ready" },
];

const NEXT_ACTION: Record<KotStatus, { label: string; next: KotStatus } | null> = {
  new: { label: "Start Preparing", next: "preparing" },
  preparing: { label: "Mark Ready", next: "ready" },
  ready: { label: "Mark Served", next: "served" },
  served: null,
};

export default function KitchenPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data: orders = [], isLoading } = useQuery({ queryKey: ["orders", tenant.id], queryFn: () => listOrders(tenant.id) });
  const { data: tables = [] } = useQuery({ queryKey: ["tables", tenant.id], queryFn: () => listTables(tenant.id) });
  const [overrides, setOverrides] = useState<Record<string, KotStatus>>({});

  const allKots = orders.flatMap((o) => o.kots.map((k) => ({ ...k, tableName: tables.find((t) => t.id === o.tableId)?.name })));
  const visibleKots = allKots.filter((k) => (overrides[k.id] ?? k.status) !== "served");

  function advance(kot: Kot & { tableName?: string }) {
    const current = overrides[kot.id] ?? kot.status;
    const action = NEXT_ACTION[current];
    if (!action) return;
    setOverrides((prev) => ({ ...prev, [kot.id]: action.next }));
    toast.success(`${kot.kotNumber} moved to ${action.next === "served" ? "Served" : action.next}`);
  }

  return (
    <div>
      <PageHeader title="Kitchen Display" description="Live view of kitchen order tickets" />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-64 rounded-xl" />
          ))}
        </div>
      ) : allKots.length === 0 ? (
        <EmptyState icon={Flame} title="No active kitchen orders" description="New KOTs sent from POS will appear here." />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {COLUMNS.map((col) => {
            const kots = visibleKots.filter((k) => (overrides[k.id] ?? k.status) === col.key);
            return (
              <div key={col.key} className="rounded-xl border border-border bg-card/40 p-3">
                <div className="mb-3 flex items-center justify-between px-1">
                  <h3 className="text-sm font-semibold text-foreground">{col.label}</h3>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    {kots.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {kots.length === 0 ? (
                    <p className="px-1 py-6 text-center text-xs text-muted-foreground">No tickets</p>
                  ) : (
                    kots.map((kot) => {
                      const action = NEXT_ACTION[col.key];
                      return (
                        <div
                          key={kot.id}
                          className={cn(
                            "rounded-lg border bg-card p-3.5 shadow-sm",
                            col.key === "new" && "border-status-pending-fg/20",
                            col.key === "preparing" && "border-status-preparing-fg/20",
                            col.key === "ready" && "border-status-served-fg/20",
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-foreground">{kot.kotNumber}</span>
                            {kot.tableName && <span className="text-xs text-muted-foreground">Table {kot.tableName}</span>}
                          </div>
                          <ul className="mt-2 space-y-1">
                            {kot.items.map((item) => (
                              <li key={item.id} className="text-sm text-foreground">
                                <span className="font-medium">{item.quantity}×</span> {item.productName}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-2 text-[11px] text-muted-foreground">Created: {kot.createdAt}</p>
                          {action && (
                            <Button size="sm" className="mt-3 w-full" onClick={() => advance(kot)}>
                              {action.label}
                            </Button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
