import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Users2, PhoneCall, Check, SkipForward, X, Plus } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listQueue } from "@/services/reservationService";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { QueueStatus, QueueToken } from "@/types";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<QueueStatus, string> = {
  waiting: "bg-status-pending text-status-pending-fg",
  called: "bg-status-preparing text-status-preparing-fg",
  seated: "bg-status-served text-status-served-fg",
  skipped: "bg-status-cancelled text-status-cancelled-fg",
  cancelled: "bg-status-cancelled text-status-cancelled-fg",
};

export default function QueuePage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data, isLoading } = useQuery({ queryKey: ["queue", tenant.id], queryFn: () => listQueue(tenant.id) });
  const [tokens, setTokens] = useState<QueueToken[] | null>(null);
  const list = tokens ?? data ?? [];
  const config = tenant.features.queue.config;

  function ensureTokens() {
    if (!tokens && data) setTokens(data);
    return tokens ?? data ?? [];
  }

  function updateStatus(id: string, status: QueueStatus) {
    const current = ensureTokens();
    setTokens(current.map((t) => (t.id === id ? { ...t, status } : t)));
    toast.success(`Token updated to ${status}`);
  }

  const waitingCount = list.filter((t) => t.status === "waiting").length;

  return (
    <div>
      <PageHeader
        title="Queue Management"
        description={config ? `Max queue size: ${config.maxQueueSize} · WhatsApp notify: ${config.whatsappNotification ? "on" : "off"}` : undefined}
        actions={
          <Button size="sm">
            <Plus className="size-4" /> Add to Queue
          </Button>
        }
      />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : list.length === 0 ? (
        <EmptyState icon={Users2} title="No one is waiting" description="Walk-in guests added to the queue will appear here." />
      ) : (
        <>
          <p className="mb-4 text-sm text-muted-foreground">{waitingCount} guests currently waiting</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {list
              .filter((t) => t.status === "waiting" || t.status === "called")
              .map((token, idx, arr) => (
                <div key={token.id} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-start justify-between">
                    <span className="text-2xl font-semibold text-foreground">#{token.tokenNumber}</span>
                    <span className={cn("rounded-md px-2 py-1 text-xs font-medium capitalize", STATUS_STYLE[token.status])}>
                      {token.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-foreground">{token.customerName}</p>
                  <p className="text-xs text-muted-foreground">{token.guests} guests · {token.createdAt}</p>
                  {token.status === "waiting" && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {arr.filter((t, i) => i < idx && t.status === "waiting").length} people ahead
                    </p>
                  )}
                  <div className="mt-3 flex gap-1.5">
                    {token.status === "waiting" && (
                      <Button size="sm" variant="outline" className="flex-1" onClick={() => updateStatus(token.id, "called")}>
                        <PhoneCall className="size-3.5" /> Call
                      </Button>
                    )}
                    <Button size="sm" className="flex-1" onClick={() => updateStatus(token.id, "seated")}>
                      <Check className="size-3.5" /> Seat
                    </Button>
                    <Button size="icon" variant="ghost" className="size-8" onClick={() => updateStatus(token.id, "skipped")}>
                      <SkipForward className="size-3.5" />
                    </Button>
                    <Button size="icon" variant="ghost" className="size-8 text-destructive" onClick={() => updateStatus(token.id, "cancelled")}>
                      <X className="size-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  );
}
