import { useQuery } from "@tanstack/react-query";
import { Receipt, Plus } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listExpenses } from "@/services/inventoryService";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function ExpensesPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data: expenses = [], isLoading } = useQuery({ queryKey: ["expenses", tenant.id], queryFn: () => listExpenses(tenant.id) });
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div>
      <PageHeader
        title="Expenses"
        description={`₹${total.toLocaleString("en-IN")} total this period`}
        actions={
          <Button size="sm">
            <Plus className="size-4" /> Add Expense
          </Button>
        }
      />

      {isLoading ? (
        <Skeleton className="h-64 rounded-xl" />
      ) : expenses.length === 0 ? (
        <EmptyState icon={Receipt} title="No expenses recorded" description="Track rent, utilities, supplies and other operating costs." />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((e) => (
                <TableRow key={e.id}>
                  <TableCell>
                    <Badge variant="outline">{e.category}</Badge>
                  </TableCell>
                  <TableCell className="text-foreground">{e.description}</TableCell>
                  <TableCell className="text-muted-foreground">{e.date}</TableCell>
                  <TableCell className="capitalize text-muted-foreground">{e.paymentMethod}</TableCell>
                  <TableCell className="text-right font-medium">₹{e.amount.toLocaleString("en-IN")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
