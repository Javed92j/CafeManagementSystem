import { useQuery } from "@tanstack/react-query";
import { IndianRupee, ShoppingBag, Grid3x3, ChefHat, CalendarClock, Users2, Boxes, Receipt } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatCard } from "@/components/common/StatCard";
import { FeatureGuard } from "@/components/common/FeatureGuard";
import { useTenantStore } from "@/stores/tenantStore";
import { listOrders, listTables } from "@/services/orderService";
import { listReservations, listQueue } from "@/services/reservationService";
import { listInventory } from "@/services/inventoryService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const SALES_TREND = [
  { day: "Mon", sales: 18400 },
  { day: "Tue", sales: 21200 },
  { day: "Wed", sales: 19800 },
  { day: "Thu", sales: 24600 },
  { day: "Fri", sales: 31200 },
  { day: "Sat", sales: 38900 },
  { day: "Sun", sales: 33500 },
];

export default function DashboardPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());

  const { data: orders = [] } = useQuery({ queryKey: ["orders", tenant.id], queryFn: () => listOrders(tenant.id) });
  const { data: tables = [] } = useQuery({ queryKey: ["tables", tenant.id], queryFn: () => listTables(tenant.id) });
  const { data: reservations = [] } = useQuery({
    queryKey: ["reservations", tenant.id],
    queryFn: () => listReservations(tenant.id),
    enabled: tenant.features.reservations.enabled,
  });
  const { data: queue = [] } = useQuery({
    queryKey: ["queue", tenant.id],
    queryFn: () => listQueue(tenant.id),
    enabled: tenant.features.queue.enabled,
  });
  const { data: inventory = [] } = useQuery({
    queryKey: ["inventory", tenant.id],
    queryFn: () => listInventory(tenant.id),
    enabled: tenant.features.inventory.enabled,
  });

  const todaySales = orders.reduce((sum, o) => sum + o.total, 0);
  const availableTables = tables.filter((t) => t.status === "available").length;
  const pendingKitchen = orders.reduce((sum, o) => sum + o.kots.filter((k) => k.status !== "served").length, 0);
  const lowStock = inventory.filter((i) => i.currentStock <= i.lowStockThreshold).length;

  return (
    <div>
      <PageHeader title={`Welcome back, ${tenant.ownerName.split(" ")[0]}`} description={`Here's what's happening at ${tenant.name} today.`} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Today's Sales" value={`₹${todaySales.toLocaleString("en-IN")}`} icon={IndianRupee} tone="brand" trend={{ value: "+12%", positive: true }} />
        <StatCard label="Today's Orders" value={String(orders.length)} icon={ShoppingBag} />
        <StatCard label="Available Tables" value={`${availableTables}/${tables.length}`} icon={Grid3x3} />
        <StatCard label="Pending Kitchen Orders" value={String(pendingKitchen)} icon={ChefHat} tone={pendingKitchen > 0 ? "warning" : "default"} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <FeatureGuard feature="reservations" fallback={null}>
          <StatCard label="Reservations Today" value={String(reservations.length)} icon={CalendarClock} />
        </FeatureGuard>
        <FeatureGuard feature="queue" fallback={null}>
          <StatCard label="Waiting Queue" value={String(queue.filter((q) => q.status === "waiting").length)} icon={Users2} />
        </FeatureGuard>
        <FeatureGuard feature="inventory" fallback={null}>
          <StatCard label="Inventory Alerts" value={String(lowStock)} icon={Boxes} tone={lowStock > 0 ? "warning" : "default"} />
        </FeatureGuard>
        <FeatureGuard feature="expenses" fallback={null}>
          <StatCard label="Expenses (MTD)" value="₹45,300" icon={Receipt} />
        </FeatureGuard>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Weekly Sales Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SALES_TREND} margin={{ left: -20, right: 10, top: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} width={40} />
                <Tooltip
                  formatter={(v) => [`₹${Number(v).toLocaleString("en-IN")}`, "Sales"]}
                  contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                />
                <Bar dataKey="sales" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
