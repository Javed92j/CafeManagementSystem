import type { Kot, Order } from "@/types";
import { PRODUCTS_BY_TENANT } from "./products";

function buildKot(id: string, orderId: string, tableId: string | undefined, status: Kot["status"], items: { name: string; qty: number; price: number }[], createdAt: string): Kot {
  return {
    id,
    kotNumber: id.toUpperCase(),
    orderId,
    tableId,
    status,
    createdAt,
    updatedAt: createdAt,
    items: items.map((it, i) => ({
      id: `${id}-item-${i}`,
      productId: `mock-${i}`,
      productName: it.name,
      quantity: it.qty,
      price: it.price,
    })),
  };
}

function sum(kots: Kot[]) {
  return kots.reduce((total, k) => total + k.items.reduce((s, it) => s + it.price * it.quantity, 0), 0);
}

const abcOrders: Order[] = [
  {
    id: "ord-t-abc-cafe-2",
    orderNumber: "ORD-1042",
    tenantId: "t-abc-cafe",
    tableId: "tbl-t-abc-cafe-2",
    type: "dine-in",
    status: "open",
    kots: [buildKot("kot-1001", "ord-t-abc-cafe-2", "tbl-t-abc-cafe-2", "new", [{ name: "Cappuccino", qty: 2, price: 180 }, { name: "Club Sandwich", qty: 1, price: 240 }], "10:42 AM")],
    subtotal: 600, tax: 30, discount: 0, total: 630, createdAt: "10:40 AM",
  },
  {
    id: "ord-t-abc-cafe-4",
    orderNumber: "ORD-1043",
    tenantId: "t-abc-cafe",
    tableId: "tbl-t-abc-cafe-4",
    type: "dine-in",
    status: "open",
    kots: [buildKot("kot-1002", "ord-t-abc-cafe-4", "tbl-t-abc-cafe-4", "preparing", [{ name: "Grilled Cheese", qty: 1, price: 190 }, { name: "Masala Chai", qty: 2, price: 90 }], "11:05 AM")],
    subtotal: 370, tax: 18.5, discount: 0, total: 388.5, createdAt: "11:03 AM",
  },
  {
    id: "ord-t-abc-cafe-5",
    orderNumber: "ORD-1044",
    tenantId: "t-abc-cafe",
    tableId: "tbl-t-abc-cafe-5",
    type: "dine-in",
    status: "open",
    kots: [buildKot("kot-1003", "ord-t-abc-cafe-5", "tbl-t-abc-cafe-5", "ready", [{ name: "Chocolate Muffin", qty: 2, price: 120 }], "11:20 AM")],
    subtotal: 240, tax: 12, discount: 0, total: 252, createdAt: "11:18 AM",
  },
];
abcOrders.forEach((o) => (o.subtotal = sum(o.kots)));

const royalOrders: Order[] = [
  {
    id: "ord-t-royal-restaurant-2",
    orderNumber: "ORD-3011",
    tenantId: "t-royal-restaurant",
    tableId: "tbl-t-royal-restaurant-2",
    type: "dine-in",
    status: "open",
    kots: [
      buildKot("kot-3001", "ord-t-royal-restaurant-2", "tbl-t-royal-restaurant-2", "new", [{ name: "Paneer Tikka", qty: 1, price: 320 }, { name: "Butter Naan", qty: 4, price: 70 }], "12:10 PM"),
      buildKot("kot-3002", "ord-t-royal-restaurant-2", "tbl-t-royal-restaurant-2", "preparing", [{ name: "Butter Chicken", qty: 1, price: 460 }], "12:14 PM"),
    ],
    subtotal: 1060, tax: 53, discount: 0, total: 1113, createdAt: "12:08 PM",
  },
  {
    id: "ord-t-royal-restaurant-3",
    orderNumber: "ORD-3012",
    tenantId: "t-royal-restaurant",
    tableId: "tbl-t-royal-restaurant-3",
    type: "dine-in",
    status: "open",
    kots: [buildKot("kot-3003", "ord-t-royal-restaurant-3", "tbl-t-royal-restaurant-3", "ready", [{ name: "Hyderabadi Chicken Biryani", qty: 2, price: 420 }], "12:25 PM")],
    subtotal: 840, tax: 42, discount: 0, total: 882, createdAt: "12:22 PM",
  },
];
royalOrders.forEach((o) => (o.subtotal = sum(o.kots)));

const pizzaOrders: Order[] = [
  {
    id: "ord-t-pizza-house-2",
    orderNumber: "ORD-5501",
    tenantId: "t-pizza-house",
    tableId: "tbl-t-pizza-house-2",
    type: "dine-in",
    status: "open",
    kots: [buildKot("kot-5001", "ord-t-pizza-house-2", "tbl-t-pizza-house-2", "preparing", [{ name: "Pepperoni", qty: 1, price: 380 }, { name: "Garlic Bread", qty: 1, price: 160 }], "1:05 PM")],
    subtotal: 540, tax: 27, discount: 0, total: 567, createdAt: "1:02 PM",
  },
];
pizzaOrders.forEach((o) => (o.subtotal = sum(o.kots)));

export const ORDERS_BY_TENANT: Record<string, Order[]> = {
  "t-abc-cafe": abcOrders,
  "t-royal-restaurant": royalOrders,
  "t-pizza-house": pizzaOrders,
};

export function productsForTenant(tenantId: string) {
  return PRODUCTS_BY_TENANT[tenantId] ?? [];
}
