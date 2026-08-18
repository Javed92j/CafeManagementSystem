import { useQuery } from "@tanstack/react-query";
import { Boxes, ArrowUp, ArrowDown, Plus } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listInventory, listStockMovements } from "@/services/inventoryService";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function InventoryPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data: items = [], isLoading } = useQuery({ queryKey: ["inventory", tenant.id], queryFn: () => listInventory(tenant.id) });
  const { data: movements = [] } = useQuery({ queryKey: ["stock-movements", tenant.id], queryFn: () => listStockMovements(tenant.id) });
  const lowStock = items.filter((i) => i.currentStock <= i.lowStockThreshold);

  const itemName = (id: string) => items.find((i) => i.id === id)?.name ?? "—";

  return (
    <div>
      <PageHeader
        title="Inventory"
        description={`${items.length} tracked items`}
        actions={
          <Button size="sm">
            <Plus className="size-4" /> Add Stock Item
          </Button>
        }
      />

      <Tabs defaultValue="stock">
        <TabsList className="mb-5">
          <TabsTrigger value="stock">Stock</TabsTrigger>
          <TabsTrigger value="low-stock">
            Low Stock {lowStock.length > 0 && <Badge variant="destructive" className="ml-1.5 px-1.5">{lowStock.length}</Badge>}
          </TabsTrigger>
          <TabsTrigger value="movements">Stock Movements</TabsTrigger>
        </TabsList>

        <TabsContent value="stock">
          {isLoading ? (
            <Skeleton className="h-64 rounded-xl" />
          ) : items.length === 0 ? (
            <EmptyState icon={Boxes} title="No inventory items yet" description="Add ingredients or products to start tracking stock." />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Current Stock</TableHead>
                    <TableHead>Low Stock At</TableHead>
                    <TableHead>Cost/Unit</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => {
                    const isLow = item.currentStock <= item.lowStockThreshold;
                    return (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium text-foreground">{item.name}</TableCell>
                        <TableCell>{item.currentStock} {item.unit}</TableCell>
                        <TableCell className="text-muted-foreground">{item.lowStockThreshold} {item.unit}</TableCell>
                        <TableCell>₹{item.costPerUnit}</TableCell>
                        <TableCell className="text-muted-foreground">{item.supplier}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={isLow ? "destructive" : "outline"}>{isLow ? "Low Stock" : "In Stock"}</Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>

        <TabsContent value="low-stock">
          {lowStock.length === 0 ? (
            <EmptyState icon={Boxes} title="Nothing low on stock" description="All tracked items are above their reorder threshold." />
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lowStock.map((item) => (
                <div key={item.id} className="rounded-xl border border-destructive/30 bg-destructive/5 p-4">
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.currentStock} {item.unit} left · reorder at {item.lowStockThreshold} {item.unit}
                  </p>
                  <Button size="sm" variant="outline" className="mt-3">
                    Reorder
                  </Button>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="movements">
          {movements.length === 0 ? (
            <EmptyState icon={Boxes} title="No stock movements recorded" />
          ) : (
            <div className="space-y-2">
              {movements.map((m) => (
                <div key={m.id} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
                  <div className={`flex size-8 shrink-0 items-center justify-center rounded-md ${m.quantity >= 0 ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>
                    {m.quantity >= 0 ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground">{itemName(m.itemId)}</p>
                    <p className="text-xs text-muted-foreground capitalize">{m.type.replace("-", " ")} · {m.note}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${m.quantity >= 0 ? "text-success" : "text-destructive"}`}>
                      {m.quantity > 0 ? "+" : ""}{m.quantity}
                    </p>
                    <p className="text-xs text-muted-foreground">{m.date}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
