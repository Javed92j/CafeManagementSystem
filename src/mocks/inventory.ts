import type { Expense, InventoryItem, StockMovement } from "@/types";

export const INVENTORY_BY_TENANT: Record<string, InventoryItem[]> = {
  "t-royal-restaurant": [
    { id: "inv-1", tenantId: "t-royal-restaurant", name: "Basmati Rice", unit: "kg", currentStock: 85, lowStockThreshold: 20, costPerUnit: 95, supplier: "Shree Grain Traders" },
    { id: "inv-2", tenantId: "t-royal-restaurant", name: "Chicken (fresh)", unit: "kg", currentStock: 12, lowStockThreshold: 15, costPerUnit: 260, supplier: "Fresh Farms Co." },
    { id: "inv-3", tenantId: "t-royal-restaurant", name: "Paneer", unit: "kg", currentStock: 6, lowStockThreshold: 10, costPerUnit: 340, supplier: "Dairy Best" },
    { id: "inv-4", tenantId: "t-royal-restaurant", name: "Tomato", unit: "kg", currentStock: 30, lowStockThreshold: 15, costPerUnit: 40, supplier: "Local Vegetable Mandi" },
    { id: "inv-5", tenantId: "t-royal-restaurant", name: "Cooking Oil", unit: "litre", currentStock: 18, lowStockThreshold: 10, costPerUnit: 150, supplier: "Shree Grain Traders" },
    { id: "inv-6", tenantId: "t-royal-restaurant", name: "Garam Masala", unit: "kg", currentStock: 3, lowStockThreshold: 5, costPerUnit: 620, supplier: "Spice World" },
  ],
  "t-pizza-house": [
    { id: "inv-7", tenantId: "t-pizza-house", name: "Mozzarella Cheese", unit: "kg", currentStock: 22, lowStockThreshold: 10, costPerUnit: 420, supplier: "Dairy Best" },
    { id: "inv-8", tenantId: "t-pizza-house", name: "Pizza Base", unit: "pcs", currentStock: 8, lowStockThreshold: 20, costPerUnit: 35, supplier: "Bakers Union" },
    { id: "inv-9", tenantId: "t-pizza-house", name: "Pepperoni", unit: "kg", currentStock: 4, lowStockThreshold: 5, costPerUnit: 580, supplier: "Fresh Farms Co." },
    { id: "inv-10", tenantId: "t-pizza-house", name: "Tomato Sauce", unit: "litre", currentStock: 15, lowStockThreshold: 8, costPerUnit: 120, supplier: "Local Vegetable Mandi" },
  ],
  "t-abc-cafe": [],
};

export const STOCK_MOVEMENTS_BY_TENANT: Record<string, StockMovement[]> = {
  "t-royal-restaurant": [
    { id: "sm-1", tenantId: "t-royal-restaurant", itemId: "inv-2", type: "sale-deduction", quantity: -3, date: "2026-08-18", note: "Butter Chicken orders" },
    { id: "sm-2", tenantId: "t-royal-restaurant", itemId: "inv-3", type: "sale-deduction", quantity: -2, date: "2026-08-18", note: "Paneer Butter Masala orders" },
    { id: "sm-3", tenantId: "t-royal-restaurant", itemId: "inv-1", type: "purchase", quantity: 50, date: "2026-08-17", note: "Restock from supplier" },
    { id: "sm-4", tenantId: "t-royal-restaurant", itemId: "inv-6", type: "wastage", quantity: -1, date: "2026-08-16", note: "Expired batch" },
  ],
  "t-pizza-house": [
    { id: "sm-5", tenantId: "t-pizza-house", itemId: "inv-8", type: "sale-deduction", quantity: -12, date: "2026-08-18", note: "Weekend orders" },
    { id: "sm-6", tenantId: "t-pizza-house", itemId: "inv-9", type: "purchase", quantity: 10, date: "2026-08-15", note: "Restock" },
  ],
  "t-abc-cafe": [],
};

export const EXPENSES_BY_TENANT: Record<string, Expense[]> = {
  "t-abc-cafe": [
    { id: "exp-1", tenantId: "t-abc-cafe", category: "Utilities", description: "Electricity bill", amount: 4200, date: "2026-08-10", paymentMethod: "upi" },
    { id: "exp-2", tenantId: "t-abc-cafe", category: "Supplies", description: "Coffee beans restock", amount: 8600, date: "2026-08-12", paymentMethod: "card" },
    { id: "exp-3", tenantId: "t-abc-cafe", category: "Maintenance", description: "Espresso machine service", amount: 2200, date: "2026-08-15", paymentMethod: "cash" },
  ],
  "t-royal-restaurant": [
    { id: "exp-4", tenantId: "t-royal-restaurant", category: "Rent", description: "Monthly rent", amount: 120000, date: "2026-08-01", paymentMethod: "other" },
    { id: "exp-5", tenantId: "t-royal-restaurant", category: "Utilities", description: "Electricity + water", amount: 18400, date: "2026-08-05", paymentMethod: "upi" },
    { id: "exp-6", tenantId: "t-royal-restaurant", category: "Supplies", description: "Vegetable and grocery restock", amount: 32500, date: "2026-08-14", paymentMethod: "card" },
  ],
  "t-pizza-house": [],
};
