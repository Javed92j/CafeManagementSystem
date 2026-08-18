import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Mail, Phone, MapPin, Calendar, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { useTenantStore } from "@/stores/tenantStore";
import { FEATURE_CATALOG } from "@/config/featureCatalog";
import type { FeatureKey } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CATEGORY_LABELS: Record<string, string> = {
  core: "Core",
  operations: "Operations",
  workforce: "Workforce",
  growth: "Growth",
};

export default function SaRestaurantDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tenant = useTenantStore((s) => s.tenants.find((t) => t.id === id));
  const toggleFeature = useTenantStore((s) => s.toggleFeature);
  const updateTenantStatus = useTenantStore((s) => s.updateTenantStatus);
  const [pendingDisable, setPendingDisable] = useState<FeatureKey | null>(null);

  if (!tenant) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <ShieldAlert className="mb-3 size-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Restaurant not found.</p>
        <Button variant="outline" size="sm" className="mt-4" onClick={() => navigate("/super-admin/restaurants")}>
          Back to restaurants
        </Button>
      </div>
    );
  }

  function handleToggle(feature: FeatureKey, next: boolean) {
    if (!tenant) return;
    if (!next) {
      setPendingDisable(feature);
      return;
    }
    toggleFeature(tenant.id, feature, true);
    toast.success(`${FEATURE_CATALOG.find((f) => f.key === feature)?.name} enabled for ${tenant.name}`);
  }

  function confirmDisable() {
    if (!tenant || !pendingDisable) return;
    toggleFeature(tenant.id, pendingDisable, false);
    toast.success(`${FEATURE_CATALOG.find((f) => f.key === pendingDisable)?.name} disabled for ${tenant.name}`);
    setPendingDisable(null);
  }

  const categories = ["core", "operations", "workforce", "growth"] as const;

  return (
    <div>
      <Link
        to="/super-admin/restaurants"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" /> Back to restaurants
      </Link>

      <PageHeader
        title={tenant.name}
        description={`${tenant.businessType.replace("-", " ")} · Registered ${tenant.createdAt}`}
        actions={
          <>
            <StatusBadge status={tenant.status === "suspended" ? "suspended" : tenant.status} />
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const next = tenant.status === "active" ? "inactive" : "active";
                updateTenantStatus(tenant.id, next);
                toast.success(`${tenant.name} ${next === "active" ? "activated" : "deactivated"}`);
              }}
            >
              {tenant.status === "active" ? "Deactivate" : "Activate"}
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Business Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <div
                className="flex size-12 shrink-0 items-center justify-center rounded-lg text-base font-semibold text-white"
                style={{ backgroundColor: tenant.brandColor }}
              >
                {tenant.logoInitial}
              </div>
              <div>
                <p className="font-medium text-foreground">{tenant.ownerName}</p>
                <p className="text-xs text-muted-foreground">Owner</p>
              </div>
            </div>
            <dl className="space-y-3 border-t border-border pt-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="size-4 shrink-0" />
                <span className="text-foreground">{tenant.email}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="size-4 shrink-0" />
                <span className="text-foreground">{tenant.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="size-4 shrink-0" />
                <span className="text-foreground">{tenant.address}, {tenant.city}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="size-4 shrink-0" />
                <span className="text-foreground">Joined {tenant.createdAt}</span>
              </div>
            </dl>
            <div className="flex items-center justify-between border-t border-border pt-4">
              <span className="text-muted-foreground">Plan</span>
              <Badge variant="outline" className="capitalize">{tenant.plan}</Badge>
            </div>
            {tenant.trialEndsAt && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Trial ends</span>
                <span className="text-foreground">{tenant.trialEndsAt}</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Features</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="core">
              <TabsList className="mb-4 flex-wrap">
                {categories.map((c) => (
                  <TabsTrigger key={c} value={c}>
                    {CATEGORY_LABELS[c]}
                  </TabsTrigger>
                ))}
              </TabsList>
              {categories.map((c) => (
                <TabsContent key={c} value={c} className="space-y-1">
                  {FEATURE_CATALOG.filter((f) => f.category === c).map((f) => {
                    const enabled = tenant.features[f.key]?.enabled ?? false;
                    return (
                      <div
                        key={f.key}
                        className="flex items-center justify-between gap-4 rounded-lg px-2 py-3 transition hover:bg-muted/50"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground">{f.name}</p>
                          <p className="text-xs text-muted-foreground">{f.description}</p>
                        </div>
                        <Switch checked={enabled} onCheckedChange={(v) => handleToggle(f.key, v)} />
                      </div>
                    );
                  })}
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <Dialog open={!!pendingDisable} onOpenChange={(open) => !open && setPendingDisable(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Disable {pendingDisable && FEATURE_CATALOG.find((f) => f.key === pendingDisable)?.name}?</DialogTitle>
            <DialogDescription>
              {tenant.name} will immediately lose access to this module and its navigation entry. This can be
              re-enabled at any time.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPendingDisable(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDisable}>
              Disable feature
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
