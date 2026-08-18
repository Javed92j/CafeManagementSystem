import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Circle,
  Flame,
  Clock,
  XCircle,
  ClipboardCheck,
  type LucideIcon,
} from "lucide-react";

type StatusKind =
  | "available"
  | "pending"
  | "preparing"
  | "partial"
  | "served"
  | "cancelled"
  | "active"
  | "inactive"
  | "trial"
  | "suspended";

const STATUS_MAP: Record<StatusKind, { label: string; icon: LucideIcon; className: string }> = {
  available: { label: "Available", icon: Circle, className: "bg-status-available text-status-available-fg" },
  pending: { label: "Pending", icon: Clock, className: "bg-status-pending text-status-pending-fg" },
  preparing: { label: "Preparing", icon: Flame, className: "bg-status-preparing text-status-preparing-fg" },
  partial: { label: "Partially Ready", icon: ClipboardCheck, className: "bg-status-partial text-status-partial-fg" },
  served: { label: "Fully Served", icon: CheckCircle2, className: "bg-status-served text-status-served-fg" },
  cancelled: { label: "Cancelled", icon: XCircle, className: "bg-status-cancelled text-status-cancelled-fg" },
  active: { label: "Active", icon: CheckCircle2, className: "bg-status-served text-status-served-fg" },
  inactive: { label: "Inactive", icon: XCircle, className: "bg-status-cancelled text-status-cancelled-fg" },
  trial: { label: "Trial", icon: Clock, className: "bg-status-preparing text-status-preparing-fg" },
  suspended: { label: "Suspended", icon: XCircle, className: "bg-status-pending text-status-pending-fg" },
};

export function StatusBadge({ status, className }: { status: StatusKind; className?: string }) {
  const meta = STATUS_MAP[status];
  const Icon = meta.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium",
        meta.className,
        className,
      )}
    >
      <Icon className="size-3.5" strokeWidth={2.5} />
      {meta.label}
    </span>
  );
}
