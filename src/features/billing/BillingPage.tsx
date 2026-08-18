import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Banknote, CreditCard, Smartphone, MoreHorizontal, Printer, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { useTenantStore } from "@/stores/tenantStore";
import { listOrders } from "@/services/orderService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PaymentMethod } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const METHODS: { key: PaymentMethod; label: string; icon: typeof Banknote }[] = [
  { key: "cash", label: "Cash", icon: Banknote },
  { key: "upi", label: "UPI", icon: Smartphone },
  { key: "card", label: "Card", icon: CreditCard },
  { key: "other", label: "Other", icon: MoreHorizontal },
];

export default function BillingPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data: orders = [] } = useQuery({ queryKey: ["orders", tenant.id], queryFn: () => listOrders(tenant.id) });
  const order = orders.find((o) => o.id === orderId) ?? orders[0];

  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [paid, setPaid] = useState(false);

  const items = order?.kots.flatMap((k) => k.items) ?? [];
  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items]);
  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const discount = 0;
  const total = subtotal + tax - discount;

  function completePayment() {
    setPaid(true);
    setConfirmOpen(false);
    toast.success("Payment completed", { description: `₹${total.toFixed(2)} received via ${method.toUpperCase()}` });
  }

  if (!order) {
    return (
      <div>
        <PageHeader title="Billing" />
        <p className="text-sm text-muted-foreground">No open order found. Start a new order from POS.</p>
        <Button variant="outline" size="sm" className="mt-4" onClick={() => navigate("/app/pos")}>
          Go to POS
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <PageHeader title="Checkout" description={`Order ${order.orderNumber}`} />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Items</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span className="text-foreground">
                {item.quantity}× {item.productName}
              </span>
              <span className="text-muted-foreground">₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="space-y-1.5 border-t border-border pt-3">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Tax</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Discount</span>
              <span>−₹{discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-base font-semibold text-foreground">
              <span>Grand Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {paid ? (
        <div className="mt-5 flex flex-col items-center rounded-xl border border-success/20 bg-success/5 px-6 py-8 text-center">
          <CheckCircle2 className="mb-3 size-8 text-success" />
          <p className="text-sm font-semibold text-foreground">Payment received</p>
          <p className="mt-1 text-sm text-muted-foreground">₹{total.toFixed(2)} via {method.toUpperCase()}</p>
          <div className="mt-4 flex gap-2">
            <Button variant="outline" size="sm">
              <Printer className="size-4" /> Print Receipt
            </Button>
            <Button size="sm" onClick={() => navigate("/app/tables")}>
              Back to Tables
            </Button>
          </div>
        </div>
      ) : (
        <>
          <Card className="mt-5">
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {METHODS.map((m) => (
                  <button
                    key={m.key}
                    onClick={() => setMethod(m.key)}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-lg border p-4 transition",
                      method === m.key ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:bg-muted",
                    )}
                  >
                    <m.icon className="size-5" />
                    <span className="text-xs font-medium">{m.label}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button className="mt-5 w-full" size="lg" onClick={() => setConfirmOpen(true)}>
            Complete Payment · ₹{total.toFixed(2)}
          </Button>
        </>
      )}

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm payment</DialogTitle>
            <DialogDescription>
              Confirm receipt of ₹{total.toFixed(2)} via {method.toUpperCase()} for order {order.orderNumber}.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button onClick={completePayment}>Confirm &amp; Complete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
