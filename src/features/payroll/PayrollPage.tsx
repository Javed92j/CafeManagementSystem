import { useQuery } from "@tanstack/react-query";
import { Wallet, Download } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listPayroll } from "@/services/payrollService";
import { listStaff } from "@/services/staffService";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { PayrollStatus } from "@/types";

const STATUS_VARIANT: Record<PayrollStatus, "outline" | "secondary" | "default"> = {
  draft: "outline",
  processing: "secondary",
  paid: "default",
};

export default function PayrollPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data: payroll = [], isLoading } = useQuery({ queryKey: ["payroll", tenant.id], queryFn: () => listPayroll(tenant.id) });
  const { data: staff = [] } = useQuery({ queryKey: ["staff", tenant.id], queryFn: () => listStaff(tenant.id) });

  const staffName = (id: string) => staff.find((s) => s.id === id)?.name ?? "—";
  const config = tenant.features.payroll.config;

  return (
    <div>
      <PageHeader
        title="Payroll"
        description={config ? `${config.payCycle} pay cycle · ${config.currency}` : undefined}
      />

      <Tabs defaultValue="processing">
        <TabsList className="mb-5 flex-wrap">
          <TabsTrigger value="structure">Salary Structure</TabsTrigger>
          <TabsTrigger value="processing">Payroll Processing</TabsTrigger>
          <TabsTrigger value="history">Salary History</TabsTrigger>
          <TabsTrigger value="payslips">Payslips</TabsTrigger>
        </TabsList>

        <TabsContent value="structure">
          {isLoading ? (
            <Skeleton className="h-64 rounded-xl" />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Basic Salary</TableHead>
                    <TableHead>Allowances</TableHead>
                    <TableHead>Overtime</TableHead>
                    <TableHead>Bonus</TableHead>
                    <TableHead>Deductions</TableHead>
                    <TableHead>Advance</TableHead>
                    <TableHead className="text-right">Final Salary</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {staff.filter((s) => s.baseSalary > 0).map((s) => (
                    <TableRow key={s.id}>
                      <TableCell className="font-medium text-foreground">{s.name}</TableCell>
                      <TableCell>₹{s.baseSalary.toLocaleString("en-IN")}</TableCell>
                      <TableCell>₹1,500</TableCell>
                      <TableCell>₹500</TableCell>
                      <TableCell>₹0</TableCell>
                      <TableCell>₹0</TableCell>
                      <TableCell>₹0</TableCell>
                      <TableCell className="text-right font-medium">₹{(s.baseSalary + 2000).toLocaleString("en-IN")}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>

        <TabsContent value="processing">
          {isLoading ? (
            <Skeleton className="h-64 rounded-xl" />
          ) : payroll.filter((p) => p.status !== "paid").length === 0 ? (
            <EmptyState icon={Wallet} title="No payroll pending" description="All payroll for this period has been processed." />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Attendance</TableHead>
                    <TableHead>Net Salary</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payroll.filter((p) => p.status !== "paid").map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium text-foreground">{staffName(p.staffId)}</TableCell>
                      <TableCell className="text-muted-foreground">{p.period}</TableCell>
                      <TableCell>{p.attendanceDays} days</TableCell>
                      <TableCell className="font-medium">₹{p.netSalary.toLocaleString("en-IN")}</TableCell>
                      <TableCell>
                        <Badge variant={STATUS_VARIANT[p.status]} className="capitalize">{p.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline">
                          Process
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>

        <TabsContent value="history">
          {isLoading ? (
            <Skeleton className="h-64 rounded-xl" />
          ) : payroll.filter((p) => p.status === "paid").length === 0 ? (
            <EmptyState icon={Wallet} title="No salary history yet" />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Base Salary</TableHead>
                    <TableHead>Overtime</TableHead>
                    <TableHead>Bonus</TableHead>
                    <TableHead>Deductions</TableHead>
                    <TableHead className="text-right">Net Salary</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payroll.filter((p) => p.status === "paid").map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium text-foreground">{staffName(p.staffId)}</TableCell>
                      <TableCell className="text-muted-foreground">{p.period}</TableCell>
                      <TableCell>₹{p.baseSalary.toLocaleString("en-IN")}</TableCell>
                      <TableCell>₹{p.overtime.toLocaleString("en-IN")}</TableCell>
                      <TableCell>₹{p.bonus.toLocaleString("en-IN")}</TableCell>
                      <TableCell>₹{p.deductions.toLocaleString("en-IN")}</TableCell>
                      <TableCell className="text-right font-medium">₹{p.netSalary.toLocaleString("en-IN")}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant={STATUS_VARIANT[p.status]} className="capitalize">{p.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>

        <TabsContent value="payslips">
          {payroll.filter((p) => p.status === "paid").length === 0 ? (
            <EmptyState icon={Wallet} title="No payslips available" />
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {payroll.filter((p) => p.status === "paid").map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">{staffName(p.staffId)}</p>
                    <p className="text-xs text-muted-foreground">{p.period}</p>
                  </div>
                  <Button size="icon" variant="ghost">
                    <Download className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
