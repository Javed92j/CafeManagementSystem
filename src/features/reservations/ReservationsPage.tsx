import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { CalendarClock, Phone, Users, Plus } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listReservations } from "@/services/reservationService";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ReservationStatus } from "@/types";

const STATUS_VARIANT: Record<ReservationStatus, "default" | "secondary" | "outline" | "destructive"> = {
  confirmed: "default",
  pending: "secondary",
  seated: "default",
  completed: "outline",
  cancelled: "destructive",
  "no-show": "destructive",
};

export default function ReservationsPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data: reservations = [], isLoading } = useQuery({
    queryKey: ["reservations", tenant.id],
    queryFn: () => listReservations(tenant.id),
  });
  const [open, setOpen] = useState(false);
  const config = tenant.features.reservations.config;

  return (
    <div>
      <PageHeader
        title="Reservations"
        description={config ? `Bookings up to ${config.maxAdvanceDays} days in advance` : undefined}
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="size-4" /> Create Reservation
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Reservation</DialogTitle>
                <DialogDescription>Book a table for a guest.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-2">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="res-name">Customer name</Label>
                    <Input id="res-name" placeholder="Full name" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="res-mobile">Mobile number</Label>
                    <Input id="res-mobile" placeholder="+91 90000 00000" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="res-date">Date</Label>
                    <Input id="res-date" type="date" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="res-time">Start time</Label>
                    <Input id="res-time" type="time" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="res-guests">Guests</Label>
                    <Input id="res-guests" type="number" min={1} defaultValue={2} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="res-notes">Notes</Label>
                  <Textarea id="res-notes" placeholder="Special requests..." />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setOpen(false);
                    toast.success("Reservation created");
                  }}
                >
                  Create Reservation
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 rounded-xl" />
          ))}
        </div>
      ) : reservations.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          title="No reservations for this date"
          description="There are no reservations scheduled. Create one to get started."
          action={
            <Button size="sm" onClick={() => setOpen(true)}>
              <Plus className="size-4" /> Create Reservation
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {reservations.map((r) => (
            <div key={r.id} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 flex-col items-center justify-center rounded-lg bg-muted text-xs font-medium text-foreground">
                  <span>{r.date.split("-")[2]}</span>
                  <span className="text-[10px] text-muted-foreground">{r.date.split("-")[1]}/{r.date.split("-")[0].slice(2)}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{r.customerName}</p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <CalendarClock className="size-3.5" /> {r.startTime}–{r.endTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="size-3.5" /> {r.guests} guests
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="size-3.5" /> {r.mobile}
                    </span>
                  </div>
                  {r.notes && <p className="mt-1 text-xs text-muted-foreground italic">{r.notes}</p>}
                </div>
              </div>
              <Badge variant={STATUS_VARIANT[r.status]} className="w-fit capitalize">
                {r.status.replace("-", " ")}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
