import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Search, Plus, Minus, Trash2, ChefHat, Receipt as ReceiptIcon } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { useTenantStore } from "@/stores/tenantStore";
import { listCategories, listProducts, listTables } from "@/services/orderService";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface CartLine {
  product: Product;
  quantity: number;
  notes?: string;
}

export default function PosPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tableIdParam = searchParams.get("table") ?? undefined;

  const { data: categories = [] } = useQuery({ queryKey: ["categories", tenant.id], queryFn: () => listCategories(tenant.id) });
  const { data: products = [] } = useQuery({ queryKey: ["products", tenant.id], queryFn: () => listProducts(tenant.id) });
  const { data: tables = [] } = useQuery({ queryKey: ["tables", tenant.id], queryFn: () => listTables(tenant.id), enabled: tenant.features.tables.enabled });

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [selectedTableId, setSelectedTableId] = useState<string | undefined>(tableIdParam);
  const [notes, setNotes] = useState("");
  const [sentKotCount, setSentKotCount] = useState(0);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = activeCategory === "all" || p.categoryId === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [products, activeCategory, search]);

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((line) => line.product.id === product.id);
      if (existing) {
        return prev.map((line) => (line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line));
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function updateQuantity(productId: string, delta: number) {
    setCart((prev) =>
      prev
        .map((line) => (line.product.id === productId ? { ...line, quantity: line.quantity + delta } : line))
        .filter((line) => line.quantity > 0),
    );
  }

  function removeLine(productId: string) {
    setCart((prev) => prev.filter((line) => line.product.id !== productId));
  }

  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const total = subtotal + tax;

  function sendToKitchen() {
    if (cart.length === 0) return;
    setSentKotCount((c) => c + 1);
    toast.success(`KOT #${1000 + sentKotCount + 1} sent to kitchen`, {
      description: `${cart.reduce((s, l) => s + l.quantity, 0)} items`,
    });
    setCart([]);
    setNotes("");
  }

  function proceedToCheckout() {
    if (cart.length === 0 && sentKotCount === 0) return;
    navigate(`/app/billing/current`);
  }

  return (
    <div className="flex flex-col gap-4 lg:h-[calc(100svh-6.5rem)] lg:flex-row">
      <div className="flex min-w-0 flex-1 flex-col">
        <PageHeader title="New Order" description={tenant.features.tables.enabled ? "Select items to add to the order" : undefined} />

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="pl-8" />
          </div>
          {tenant.features.tables.enabled && (
            <Select value={selectedTableId} onValueChange={setSelectedTableId}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Select table" />
              </SelectTrigger>
              <SelectContent>
                {tables.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.name} · {t.zone}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
          <Button
            variant={activeCategory === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory("all")}
            className="shrink-0"
          >
            All
          </Button>
          {categories.map((c) => (
            <Button
              key={c.id}
              variant={activeCategory === c.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(c.id)}
              className="shrink-0"
            >
              {c.name}
            </Button>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-card/40 p-3 lg:flex-1 lg:overflow-y-auto">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                disabled={!product.available}
                onClick={() => addToCart(product)}
                className={cn(
                  "flex flex-col items-start rounded-xl border border-border bg-card p-3.5 text-left transition active:scale-[0.98]",
                  product.available ? "hover:border-primary/40 hover:shadow-sm" : "cursor-not-allowed opacity-50",
                )}
              >
                <div className="flex w-full items-start justify-between">
                  <span
                    className={cn(
                      "mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-sm border-2",
                      product.isVeg ? "border-success" : "border-destructive",
                    )}
                  >
                    <span className={cn("size-1.5 rounded-full", product.isVeg ? "bg-success" : "bg-destructive")} />
                  </span>
                  {!product.available && (
                    <Badge variant="outline" className="text-[10px]">
                      Sold out
                    </Badge>
                  )}
                </div>
                <p className="mt-2 text-sm font-medium text-foreground">{product.name}</p>
                <p className="mt-1 text-sm font-semibold text-primary">₹{product.price}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col rounded-xl border border-border bg-card lg:w-96">
        <div className="flex items-center justify-between border-b border-border p-4">
          <h3 className="text-sm font-semibold text-foreground">Current Order</h3>
          {sentKotCount > 0 && (
            <Badge variant="outline" className="gap-1">
              <ChefHat className="size-3" /> {sentKotCount} KOT sent
            </Badge>
          )}
        </div>

        <div className="p-4 lg:flex-1 lg:overflow-y-auto">
          {cart.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">No items added yet</p>
          ) : (
            <div className="space-y-3">
              {cart.map((line) => (
                <div key={line.product.id} className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">{line.product.name}</p>
                    <p className="text-xs text-muted-foreground">₹{line.product.price} each</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="outline" size="icon" className="size-7" onClick={() => updateQuantity(line.product.id, -1)}>
                      <Minus className="size-3" />
                    </Button>
                    <span className="w-5 text-center text-sm font-medium">{line.quantity}</span>
                    <Button variant="outline" size="icon" className="size-7" onClick={() => updateQuantity(line.product.id, 1)}>
                      <Plus className="size-3" />
                    </Button>
                    <Button variant="ghost" size="icon" className="size-7 text-muted-foreground" onClick={() => removeLine(line.product.id)}>
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add order notes (e.g. less spicy, allergy)..."
                className="mt-2 min-h-16 text-sm"
              />
            </div>
          )}
        </div>

        <div className="space-y-2 border-t border-border p-4">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Tax (5%)</span>
            <span>₹{tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-base font-semibold text-foreground">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2">
            <Button variant="outline" disabled={cart.length === 0} onClick={sendToKitchen}>
              <ChefHat className="size-4" /> Send to Kitchen
            </Button>
            <Button disabled={cart.length === 0 && sentKotCount === 0} onClick={proceedToCheckout}>
              <ReceiptIcon className="size-4" /> Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
