import type { LucideIcon } from "lucide-react";
import { LockKeyhole, Inbox, AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";
import type { FeatureKey } from "@/types";
import { FEATURE_CATALOG } from "@/config/featureCatalog";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon: Icon = Inbox, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Icon className="size-6" />
      </div>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = "Something went wrong", description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-destructive/20 bg-destructive/5 px-6 py-16 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangle className="size-6" />
      </div>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function FeatureDisabledState({ feature }: { feature: FeatureKey }) {
  const meta = FEATURE_CATALOG.find((f) => f.key === feature);
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-20 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <LockKeyhole className="size-6" />
      </div>
      <h3 className="text-sm font-semibold text-foreground">{meta?.name ?? "This module"} is not enabled</h3>
      <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
        {meta?.description ?? "This feature is not part of your current plan."} Contact your platform administrator
        to enable it for your business.
      </p>
      <Button variant="outline" size="sm" className="mt-5" disabled>
        Request access
      </Button>
    </div>
  );
}
