import { useQuery } from "@tanstack/react-query";
import { Clock4, Plus } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listShifts, listStaff } from "@/services/staffService";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function ShiftsPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data: shifts = [], isLoading } = useQuery({ queryKey: ["shifts", tenant.id], queryFn: () => listShifts(tenant.id) });
  const { data: staff = [] } = useQuery({ queryKey: ["staff", tenant.id], queryFn: () => listStaff(tenant.id) });

  return (
    <div>
      <PageHeader
        title="Shift Management"
        description="Schedule shifts and assign staff"
        actions={
          <Button size="sm">
            <Plus className="size-4" /> Add Shift
          </Button>
        }
      />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : shifts.length === 0 ? (
        <EmptyState icon={Clock4} title="No shifts configured" description="Create your first shift schedule." />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {shifts.map((shift) => {
            const assigned = staff.filter((s) => shift.assignedStaffIds.includes(s.id));
            return (
              <div key={shift.id} className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Clock4 className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{shift.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {shift.startTime} – {shift.endTime}
                    </p>
                  </div>
                </div>
                <div className="mt-4 border-t border-border pt-4">
                  <p className="mb-2 text-xs font-medium text-muted-foreground">Assigned staff ({assigned.length})</p>
                  <div className="flex flex-wrap gap-2">
                    {assigned.map((s) => (
                      <div key={s.id} className="flex items-center gap-1.5 rounded-full border border-border bg-muted/40 py-1 pl-1 pr-3">
                        <Avatar className="size-6">
                          <AvatarFallback className="text-[10px] font-medium">{s.avatarInitial}</AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-medium text-foreground">{s.name}</span>
                      </div>
                    ))}
                    {assigned.length === 0 && <p className="text-xs text-muted-foreground">No one assigned yet</p>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
