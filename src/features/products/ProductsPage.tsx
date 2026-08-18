import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Package, Plus } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { useTenantStore } from "@/stores/tenantStore";
import { listCategories, listProducts } from "@/services/orderService";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export default function ProductsPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());
  const { data: categories = [] } = useQuery({ queryKey: ["categories", tenant.id], queryFn: () => listCategories(tenant.id) });
  const { data: products = [], isLoading } = useQuery({ queryKey: ["products", tenant.id], queryFn: () => listProducts(tenant.id) });
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [availability, setAvailability] = useState<Record<string, boolean>>({});

  const filtered = products.filter((p) => {
    const matchCategory = activeCategory === "all" || p.categoryId === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div>
      <PageHeader
        title="Products"
        description={`${products.length} items across ${categories.length} categories`}
        actions={
          <Button size="sm">
            <Plus className="size-4" /> Add Product
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="pl-8" />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <Button variant={activeCategory === "all" ? "default" : "outline"} size="sm" onClick={() => setActiveCategory("all")} className="shrink-0">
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
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Package} title="No products found" description="Try a different search or category." />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => {
            const available = availability[product.id] ?? product.available;
            return (
              <div key={product.id} className={cn("rounded-xl border border-border bg-card p-4", !available && "opacity-60")}>
                <div className="flex items-start justify-between">
                  <span
                    className={cn(
                      "flex size-3.5 shrink-0 items-center justify-center rounded-sm border-2",
                      product.isVeg ? "border-success" : "border-destructive",
                    )}
                  >
                    <span className={cn("size-1.5 rounded-full", product.isVeg ? "bg-success" : "bg-destructive")} />
                  </span>
                  <Switch
                    checked={available}
                    onCheckedChange={(v) => setAvailability((prev) => ({ ...prev, [product.id]: v }))}
                  />
                </div>
                <p className="mt-2 text-sm font-medium text-foreground">{product.name}</p>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{product.description}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-primary">₹{product.price}</span>
                  {product.stockTracked && (
                    <Badge variant={product.stockQty !== undefined && product.stockQty <= (product.lowStockThreshold ?? 0) ? "destructive" : "outline"} className="text-[10px]">
                      {product.stockQty} in stock
                    </Badge>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
