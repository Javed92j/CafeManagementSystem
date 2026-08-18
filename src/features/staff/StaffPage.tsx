import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, UserSquare2, Plus } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listStaff } from "@/services/staffService";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/common/StatusBadge";

export default function StaffPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data: staff = [], isLoading } = useQuery({ queryKey: ["staff", tenant.id], queryFn: () => listStaff(tenant.id) });
  const [search, setSearch] = useState("");

  const filtered = staff.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <PageHeader
        title="Staff"
        description={`${staff.length} employees at ${tenant.name}`}
        actions={
          <Button size="sm">
            <Plus className="size-4" /> Add Employee
          </Button>
        }
      />

      <div className="relative mb-4 max-w-xs">
        <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or role..." className="pl-8" />
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 rounded-lg" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={UserSquare2} title="No employees found" description="Add your first employee to get started." />
      ) : (
        <>
          <div className="hidden overflow-x-auto rounded-xl border border-border lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Employee ID</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Mobile</TableHead>
                  <TableHead>Joining Date</TableHead>
                  <TableHead>Status</TableHead>
                  {tenant.features.payroll.enabled && <TableHead className="text-right">Salary</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Avatar className="size-8">
                          <AvatarFallback className="bg-muted text-xs font-medium">{s.avatarInitial}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-foreground">{s.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{s.employeeId}</TableCell>
                    <TableCell>{s.role}</TableCell>
                    <TableCell className="text-muted-foreground">{s.mobile}</TableCell>
                    <TableCell className="text-muted-foreground">{s.joiningDate}</TableCell>
                    <TableCell>
                      <StatusBadge status={s.status === "active" ? "active" : s.status === "on-leave" ? "trial" : "inactive"} />
                    </TableCell>
                    {tenant.features.payroll.enabled && (
                      <TableCell className="text-right font-medium">{s.baseSalary > 0 ? `₹${s.baseSalary.toLocaleString("en-IN")}` : "—"}</TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
            {filtered.map((s) => (
              <div key={s.id} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Avatar className="size-9">
                      <AvatarFallback className="bg-muted text-xs font-medium">{s.avatarInitial}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-foreground">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.role}</p>
                    </div>
                  </div>
                  <StatusBadge status={s.status === "active" ? "active" : s.status === "on-leave" ? "trial" : "inactive"} />
                </div>
                <p className="mt-3 text-xs text-muted-foreground">{s.employeeId} · Joined {s.joiningDate}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
