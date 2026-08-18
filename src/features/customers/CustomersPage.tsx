import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Contact } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listCustomers } from "@/services/customerService";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function CustomersPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data: customers = [], isLoading } = useQuery({ queryKey: ["customers", tenant.id], queryFn: () => listCustomers(tenant.id) });
  const [search, setSearch] = useState("");

  const filtered = customers.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.mobile.includes(search),
  );

  return (
    <div>
      <PageHeader title="Customers" description={`${customers.length} customer profiles`} />

      <div className="relative mb-4 max-w-xs">
        <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or mobile..." className="pl-8" />
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 rounded-lg" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Contact} title="No customers found" description="Customer profiles will appear here after their first order." />
      ) : (
        <>
          <div className="hidden overflow-x-auto rounded-xl border border-border lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Mobile</TableHead>
                  <TableHead>Visits</TableHead>
                  <TableHead>Orders</TableHead>
                  <TableHead>Total Spend</TableHead>
                  <TableHead>Last Visit</TableHead>
                  {tenant.features.loyalty.enabled && <TableHead>Loyalty Points</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Avatar className="size-8">
                          <AvatarFallback className="bg-muted text-xs font-medium">
                            {c.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-foreground">{c.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{c.mobile}</TableCell>
                    <TableCell>{c.visits}</TableCell>
                    <TableCell>{c.totalOrders}</TableCell>
                    <TableCell className="font-medium">₹{c.totalSpend.toLocaleString("en-IN")}</TableCell>
                    <TableCell className="text-muted-foreground">{c.lastVisit}</TableCell>
                    {tenant.features.loyalty.enabled && <TableCell>{c.loyaltyPoints ?? 0}</TableCell>}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
            {filtered.map((c) => (
              <div key={c.id} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-9">
                    <AvatarFallback className="bg-muted text-xs font-medium">
                      {c.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.mobile}</p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                  <div>
                    <p className="font-semibold text-foreground">{c.visits}</p>
                    <p className="text-muted-foreground">Visits</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{c.totalOrders}</p>
                    <p className="text-muted-foreground">Orders</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">₹{c.totalSpend.toLocaleString("en-IN")}</p>
                    <p className="text-muted-foreground">Spend</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
