import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Plus, Users } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listTables } from "@/services/orderService";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { TableStatus } from "@/types";

const STATUS_BG: Record<TableStatus, string> = {
  available: "border-border bg-card",
  pending: "border-transparent bg-status-pending",
  preparing: "border-transparent bg-status-preparing",
  partial: "border-transparent bg-status-partial",
  served: "border-transparent bg-status-served",
  cancelled: "border-transparent bg-status-cancelled",
};

const FILTERS: { label: string; value: TableStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Available", value: "available" },
  { label: "Pending", value: "pending" },
  { label: "Preparing", value: "preparing" },
  { label: "Served", value: "served" },
];

export default function TablesPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const [filter, setFilter] = useState<TableStatus | "all">("all");
  const { data: tables = [], isLoading } = useQuery({
    queryKey: ["tables", tenant.id],
    queryFn: () => listTables(tenant.id),
  });

  const zones = useMemo(() => Array.from(new Set(tables.map((t) => t.zone))), [tables]);
  const filteredTables = filter === "all" ? tables : tables.filter((t) => t.status === filter);

  return (
    <div>
      <PageHeader
        title="Table Management"
        description={`${tables.length} tables across ${zones.length} zone${zones.length === 1 ? "" : "s"}`}
        actions={
          <Button size="sm">
            <Plus className="size-4" /> Add Table
          </Button>
        }
      />

      <Tabs value={filter} onValueChange={(v) => setFilter(v as TableStatus | "all")} className="mb-5">
        <TabsList className="flex-wrap">
          {FILTERS.map((f) => (
            <TabsTrigger key={f.value} value={f.value}>
              {f.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
      ) : filteredTables.length === 0 ? (
        <EmptyState title="No tables in this state" description="Try a different filter or add a new table." />
      ) : (
        zones
          .filter((zone) => filteredTables.some((t) => t.zone === zone))
          .map((zone) => (
            <div key={zone} className="mb-6">
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">{zone}</h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
                {filteredTables
                  .filter((t) => t.zone === zone)
                  .map((table) => (
                    <Link
                      key={table.id}
                      to={table.status === "available" ? "/app/pos" : `/app/pos?table=${table.id}`}
                      className={cn(
                        "flex flex-col justify-between rounded-xl border p-3.5 transition hover:shadow-sm",
                        STATUS_BG[table.status],
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <span className="text-lg font-semibold text-foreground">{table.name}</span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Users className="size-3.5" /> {table.capacity}
                        </span>
                      </div>
                      <div className="mt-3">
                        <StatusBadge status={table.status} />
                        {table.occupiedSince && (
                          <p className="mt-1.5 text-[11px] text-muted-foreground">Since {table.occupiedSince}</p>
                        )}
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          ))
      )}
    </div>
  );
}
