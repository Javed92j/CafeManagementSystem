import { useQuery } from "@tanstack/react-query";
import { ClipboardList } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listAttendance, listStaff } from "@/services/staffService";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { AttendanceStatus } from "@/types";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const STATUS_STYLE: Record<AttendanceStatus, string> = {
  present: "bg-status-served text-status-served-fg",
  absent: "bg-status-pending text-status-pending-fg",
  leave: "bg-status-cancelled text-status-cancelled-fg",
  late: "bg-status-preparing text-status-preparing-fg",
  "half-day": "bg-status-partial text-status-partial-fg",
};

const STATUS_LABEL: Record<AttendanceStatus, string> = {
  present: "P",
  absent: "A",
  leave: "L",
  late: "LT",
  "half-day": "HD",
};

export default function AttendancePage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data: staff = [] } = useQuery({ queryKey: ["staff", tenant.id], queryFn: () => listStaff(tenant.id) });
  const { data: records = [], isLoading } = useQuery({ queryKey: ["attendance", tenant.id], queryFn: () => listAttendance(tenant.id) });

  const dates = Array.from(new Set(records.map((r) => r.date))).sort();
  const staffWithAttendance = staff.filter((s) => records.some((r) => r.staffId === s.id));

  return (
    <div>
      <PageHeader title="Attendance" description="Employee check-in / check-out tracking" />

      {isLoading ? (
        <Skeleton className="h-64 rounded-xl" />
      ) : staffWithAttendance.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No attendance records yet" description="Attendance will appear once employees start checking in." />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="sticky left-0 z-10 bg-muted/40 px-3 py-2.5 text-left font-medium text-muted-foreground">Employee</th>
                {dates.map((d) => (
                  <th key={d} className="px-2 py-2.5 text-center text-xs font-medium text-muted-foreground">
                    {d.slice(5)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staffWithAttendance.map((s) => (
                <tr key={s.id} className="border-b border-border last:border-0">
                  <td className="sticky left-0 z-10 bg-card px-3 py-2.5 font-medium text-foreground">{s.name}</td>
                  {dates.map((d) => {
                    const record = records.find((r) => r.staffId === s.id && r.date === d);
                    if (!record) return <td key={d} className="px-2 py-2.5 text-center text-muted-foreground">—</td>;
                    return (
                      <td key={d} className="px-2 py-2.5 text-center">
                        <Tooltip delayDuration={100}>
                          <TooltipTrigger asChild>
                            <span
                              className={cn(
                                "inline-flex size-6 items-center justify-center rounded-md text-[10px] font-semibold",
                                STATUS_STYLE[record.status],
                              )}
                            >
                              {STATUS_LABEL[record.status]}
                            </span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="capitalize">{record.status.replace("-", " ")}</p>
                            {record.checkIn && <p>In: {record.checkIn} · Out: {record.checkOut}</p>}
                          </TooltipContent>
                        </Tooltip>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
