import { PageHeader } from "@/components/common/PageHeader";
import { useTenantStore } from "@/stores/tenantStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, CreditCard, Package2, ShoppingBag, UserSquare2, Wallet, Receipt } from "lucide-react";
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const SALES_DATA = [
  { month: "Mar", sales: 210000 },
  { month: "Apr", sales: 245000 },
  { month: "May", sales: 268000 },
  { month: "Jun", sales: 251000 },
  { month: "Jul", sales: 289000 },
  { month: "Aug", sales: 176000 },
];

const PAYMENT_SPLIT = [
  { name: "Cash", value: 34 },
  { name: "UPI", value: 42 },
  { name: "Card", value: 20 },
  { name: "Other", value: 4 },
];

const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"];

export default function ReportsPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());

  const availableReports = [
    { key: "sales", label: "Sales Report", icon: TrendingUp, always: true },
    { key: "payment", label: "Payment Report", icon: CreditCard, always: true },
    { key: "product", label: "Product Report", icon: Package2, feature: "products" as const },
    { key: "order", label: "Order Report", icon: ShoppingBag, feature: "pos" as const },
    { key: "staff", label: "Staff Report", icon: UserSquare2, feature: "staff" as const },
    { key: "payroll", label: "Payroll Report", icon: Wallet, feature: "payroll" as const },
    { key: "expense", label: "Expense Report", icon: Receipt, feature: "expenses" as const },
  ].filter((r) => r.always || (r.feature && tenant.features[r.feature]?.enabled));

  return (
    <div>
      <PageHeader title="Reports" description="Business performance across your enabled modules" />

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {availableReports.map((r) => (
          <div key={r.key} className="flex items-center gap-2.5 rounded-lg border border-border bg-card p-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
              <r.icon className="size-4" />
            </div>
            <span className="text-sm font-medium text-foreground">{r.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Sales Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SALES_DATA} margin={{ left: -10, right: 10, top: 10 }}>
                  <defs>
                    <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} width={50} tickFormatter={(v) => `₹${v / 1000}k`} />
                  <Tooltip
                    formatter={(v) => [`₹${Number(v).toLocaleString("en-IN")}`, "Sales"]}
                    contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="var(--chart-1)" strokeWidth={2} fill="url(#salesFill)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Payment Method Split</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={PAYMENT_SPLIT} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                    {PAYMENT_SPLIT.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {availableReports.length <= 2 && (
        <div className="mt-6 flex items-center gap-2 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
          <BarChart3 className="size-4" />
          Enable more modules like Staff, Payroll or Inventory to unlock additional reports.
        </div>
      )}
    </div>
  );
}
