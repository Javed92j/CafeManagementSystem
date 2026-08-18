import { Check } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { useTenantStore } from "@/stores/tenantStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "₹1,499/mo",
    description: "For single-location cafés getting started",
    features: ["POS & Billing", "Table management", "Basic reports", "Up to 5 staff accounts"],
  },
  {
    id: "professional",
    name: "Professional",
    price: "₹3,999/mo",
    description: "For growing restaurants with reservations & staff needs",
    features: ["Everything in Starter", "Reservations & queue", "Staff, attendance & shifts", "Customer profiles"],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    description: "For multi-outlet operations needing full control",
    features: ["Everything in Professional", "Inventory & payroll", "Loyalty & QR ordering", "Advanced analytics"],
  },
];

export default function SaPlansPage() {
  const tenants = useTenantStore((s) => s.tenants);

  return (
    <div>
      <PageHeader title="Plans" description="Subscription tiers available to restaurants on the platform" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const count = tenants.filter((t) => t.plan === plan.id).length;
          return (
            <Card key={plan.id} className={cn(plan.highlighted && "border-primary shadow-sm")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold">{plan.name}</CardTitle>
                  {plan.highlighted && <Badge>Most popular</Badge>}
                </div>
                <p className="text-2xl font-semibold text-foreground">{plan.price}</p>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{count}</span> restaurant{count === 1 ? "" : "s"} on
                  this plan
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
