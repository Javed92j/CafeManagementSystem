import { useMemo, useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { FEATURE_CATALOG } from "@/config/featureCatalog";
import { useTenantStore } from "@/stores/tenantStore";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings2 } from "lucide-react";

const CATEGORY_LABELS: Record<string, string> = {
  all: "All",
  core: "Core",
  operations: "Operations",
  workforce: "Workforce",
  growth: "Growth",
};

export default function SaFeaturesPage() {
  const tenants = useTenantStore((s) => s.tenants);
  const [category, setCategory] = useState("all");

  const features = useMemo(
    () =>
      FEATURE_CATALOG.map((f) => ({
        ...f,
        enabledCount: tenants.filter((t) => t.features[f.key]?.enabled).length,
      })),
    [tenants],
  );

  const filtered = category === "all" ? features : features.filter((f) => f.category === category);

  return (
    <div>
      <PageHeader title="Feature Management" description="Global catalog of features available across the platform" />

      <Tabs value={category} onValueChange={setCategory}>
        <TabsList className="mb-5 flex-wrap">
          {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
            <TabsTrigger key={key} value={key}>
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value={category} className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((f) => (
            <Card key={f.key}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Settings2 className="size-4" />
                  </div>
                  <Badge variant="outline" className="capitalize">
                    {f.category}
                  </Badge>
                </div>
                <h3 className="mt-3 text-sm font-semibold text-foreground">{f.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                  <span>
                    Enabled for <span className="font-medium text-foreground">{f.enabledCount}</span> / {tenants.length}{" "}
                    restaurants
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${(f.enabledCount / tenants.length) * 100}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
