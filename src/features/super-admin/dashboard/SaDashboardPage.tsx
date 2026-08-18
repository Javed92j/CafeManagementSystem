import { Building2, Users, CreditCard, Activity, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatCard } from "@/components/common/StatCard";
import { useTenantStore } from "@/stores/tenantStore";
import { FEATURE_CATALOG } from "@/config/featureCatalog";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { StatusBadge } from "@/components/common/StatusBadge";

const GROWTH_DATA = [
  { month: "Mar", restaurants: 6 },
  { month: "Apr", restaurants: 9 },
  { month: "May", restaurants: 13 },
  { month: "Jun", restaurants: 17 },
  { month: "Jul", restaurants: 22 },
  { month: "Aug", restaurants: 26 },
];

const CHART_COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

export default function SaDashboardPage() {
  const tenants = useTenantStore((s) => s.tenants);

  const stats = useMemo(() => {
    const active = tenants.filter((t) => t.status === "active").length;
    const trial = tenants.filter((t) => t.status === "trial").length;
    const inactive = tenants.filter((t) => t.status === "inactive" || t.status === "suspended").length;
    return { total: tenants.length, active, trial, inactive };
  }, [tenants]);

  const featureUsage = useMemo(
    () =>
      FEATURE_CATALOG.slice(0, 8).map((f) => ({
        name: f.name,
        count: tenants.filter((t) => t.features[f.key]?.enabled).length,
      })),
    [tenants],
  );

  const planDistribution = useMemo(() => {
    const map: Record<string, number> = { starter: 0, professional: 0, enterprise: 0 };
    tenants.forEach((t) => (map[t.plan] += 1));
    return Object.entries(map).map(([plan, count]) => ({ plan, count }));
  }, [tenants]);

  return (
    <div>
      <PageHeader title="Platform Dashboard" description="Overview across all registered businesses" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Restaurants" value={String(stats.total)} icon={Building2} tone="brand" trend={{ value: "+18% this quarter", positive: true }} />
        <StatCard label="Active Restaurants" value={String(stats.active)} icon={Activity} />
        <StatCard label="Trial Restaurants" value={String(stats.trial)} icon={TrendingUp} tone="warning" />
        <StatCard label="Active Subscriptions" value={String(stats.active)} icon={CreditCard} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Restaurant Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={GROWTH_DATA} margin={{ left: -20, right: 10, top: 10 }}>
                  <defs>
                    <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} width={28} />
                  <Tooltip
                    contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                  />
                  <Area type="monotone" dataKey="restaurants" stroke="var(--chart-1)" strokeWidth={2} fill="url(#growthFill)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Subscription Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={planDistribution} margin={{ left: -20, right: 10, top: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="plan" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} className="capitalize" />
                  <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} width={28} allowDecimals={false} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {planDistribution.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-5">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Feature Usage</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {featureUsage.map((f) => (
              <div key={f.name} className="flex items-center gap-3">
                <span className="w-32 shrink-0 truncate text-sm text-foreground">{f.name}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${(f.count / tenants.length) * 100}%` }}
                  />
                </div>
                <span className="w-6 shrink-0 text-right text-xs text-muted-foreground">{f.count}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="xl:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold">Recent Restaurants</CardTitle>
            <Link to="/super-admin/restaurants" className="text-xs font-medium text-primary hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-1">
            {tenants.map((t) => (
              <Link
                key={t.id}
                to={`/super-admin/restaurants/${t.id}`}
                className="flex items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-muted"
              >
                <div
                  className="flex size-8 shrink-0 items-center justify-center rounded-md text-xs font-semibold text-white"
                  style={{ backgroundColor: t.brandColor }}
                >
                  {t.logoInitial}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{t.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{t.city} · {t.plan}</p>
                </div>
                <StatusBadge status={t.status === "suspended" ? "suspended" : t.status} />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
