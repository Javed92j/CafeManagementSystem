import type { Category, Product } from "@/types";

const cafeCategories: Category[] = [
  { id: "cat-c1", tenantId: "t-abc-cafe", name: "Coffee", sortOrder: 1 },
  { id: "cat-c2", tenantId: "t-abc-cafe", name: "Tea", sortOrder: 2 },
  { id: "cat-c3", tenantId: "t-abc-cafe", name: "Sandwiches", sortOrder: 3 },
  { id: "cat-c4", tenantId: "t-abc-cafe", name: "Pastries", sortOrder: 4 },
  { id: "cat-c5", tenantId: "t-abc-cafe", name: "Cold Beverages", sortOrder: 5 },
];

const cafeProducts: Product[] = [
  { id: "p-c1", tenantId: "t-abc-cafe", categoryId: "cat-c1", name: "Cappuccino", description: "Espresso with steamed milk foam", price: 180, available: true, isVeg: true, stockTracked: false },
  { id: "p-c2", tenantId: "t-abc-cafe", categoryId: "cat-c1", name: "Café Latte", description: "Smooth espresso with milk", price: 190, available: true, isVeg: true, stockTracked: false },
  { id: "p-c3", tenantId: "t-abc-cafe", categoryId: "cat-c1", name: "Americano", description: "Espresso with hot water", price: 160, available: true, isVeg: true, stockTracked: false },
  { id: "p-c4", tenantId: "t-abc-cafe", categoryId: "cat-c1", name: "Espresso Shot", description: "Double shot espresso", price: 140, available: true, isVeg: true, stockTracked: false },
  { id: "p-c5", tenantId: "t-abc-cafe", categoryId: "cat-c2", name: "Masala Chai", description: "Spiced Indian tea", price: 90, available: true, isVeg: true, stockTracked: false },
  { id: "p-c6", tenantId: "t-abc-cafe", categoryId: "cat-c2", name: "Green Tea", description: "Antioxidant rich green tea", price: 110, available: true, isVeg: true, stockTracked: false },
  { id: "p-c7", tenantId: "t-abc-cafe", categoryId: "cat-c3", name: "Club Sandwich", description: "Triple layer veg club sandwich", price: 240, available: true, isVeg: true, stockTracked: false },
  { id: "p-c8", tenantId: "t-abc-cafe", categoryId: "cat-c3", name: "Grilled Cheese", description: "Toasted cheese sandwich", price: 190, available: true, isVeg: true, stockTracked: false },
  { id: "p-c9", tenantId: "t-abc-cafe", categoryId: "cat-c3", name: "Chicken Panini", description: "Grilled chicken panini", price: 260, available: true, isVeg: false, stockTracked: false },
  { id: "p-c10", tenantId: "t-abc-cafe", categoryId: "cat-c4", name: "Butter Croissant", description: "Flaky French croissant", price: 130, available: true, isVeg: true, stockTracked: false },
  { id: "p-c11", tenantId: "t-abc-cafe", categoryId: "cat-c4", name: "Chocolate Muffin", description: "Rich chocolate chip muffin", price: 120, available: false, isVeg: true, stockTracked: false },
  { id: "p-c12", tenantId: "t-abc-cafe", categoryId: "cat-c5", name: "Cold Brew", description: "Slow steeped cold coffee", price: 200, available: true, isVeg: true, stockTracked: false },
  { id: "p-c13", tenantId: "t-abc-cafe", categoryId: "cat-c5", name: "Iced Lemon Tea", description: "Refreshing citrus iced tea", price: 150, available: true, isVeg: true, stockTracked: false },
];

const royalCategories: Category[] = [
  { id: "cat-r1", tenantId: "t-royal-restaurant", name: "Starters", sortOrder: 1 },
  { id: "cat-r2", tenantId: "t-royal-restaurant", name: "Main Course", sortOrder: 2 },
  { id: "cat-r3", tenantId: "t-royal-restaurant", name: "Biryani & Rice", sortOrder: 3 },
  { id: "cat-r4", tenantId: "t-royal-restaurant", name: "Breads", sortOrder: 4 },
  { id: "cat-r5", tenantId: "t-royal-restaurant", name: "Desserts", sortOrder: 5 },
  { id: "cat-r6", tenantId: "t-royal-restaurant", name: "Beverages", sortOrder: 6 },
];

const royalProducts: Product[] = [
  { id: "p-r1", tenantId: "t-royal-restaurant", categoryId: "cat-r1", name: "Paneer Tikka", description: "Chargrilled cottage cheese skewers", price: 320, available: true, isVeg: true, stockTracked: true, stockQty: 40, lowStockThreshold: 10 },
  { id: "p-r2", tenantId: "t-royal-restaurant", categoryId: "cat-r1", name: "Chicken Seekh Kebab", description: "Minced chicken skewers", price: 380, available: true, isVeg: false, stockTracked: true, stockQty: 25, lowStockThreshold: 10 },
  { id: "p-r3", tenantId: "t-royal-restaurant", categoryId: "cat-r1", name: "Soup of the Day", description: "Chef's seasonal soup", price: 210, available: true, isVeg: true, stockTracked: false },
  { id: "p-r4", tenantId: "t-royal-restaurant", categoryId: "cat-r2", name: "Butter Chicken", description: "Creamy tomato chicken curry", price: 460, available: true, isVeg: false, stockTracked: true, stockQty: 30, lowStockThreshold: 8 },
  { id: "p-r5", tenantId: "t-royal-restaurant", categoryId: "cat-r2", name: "Paneer Butter Masala", description: "Cottage cheese in rich gravy", price: 380, available: true, isVeg: true, stockTracked: true, stockQty: 5, lowStockThreshold: 10 },
  { id: "p-r6", tenantId: "t-royal-restaurant", categoryId: "cat-r2", name: "Dal Makhani", description: "Slow-cooked black lentils", price: 300, available: true, isVeg: true, stockTracked: false },
  { id: "p-r7", tenantId: "t-royal-restaurant", categoryId: "cat-r3", name: "Hyderabadi Chicken Biryani", description: "Aromatic dum biryani", price: 420, available: true, isVeg: false, stockTracked: true, stockQty: 20, lowStockThreshold: 8 },
  { id: "p-r8", tenantId: "t-royal-restaurant", categoryId: "cat-r3", name: "Veg Biryani", description: "Fragrant basmati veg biryani", price: 340, available: true, isVeg: true, stockTracked: true, stockQty: 18, lowStockThreshold: 8 },
  { id: "p-r9", tenantId: "t-royal-restaurant", categoryId: "cat-r4", name: "Butter Naan", description: "Tandoor baked bread", price: 70, available: true, isVeg: true, stockTracked: false },
  { id: "p-r10", tenantId: "t-royal-restaurant", categoryId: "cat-r4", name: "Garlic Naan", description: "Garlic and herb naan", price: 85, available: true, isVeg: true, stockTracked: false },
  { id: "p-r11", tenantId: "t-royal-restaurant", categoryId: "cat-r5", name: "Gulab Jamun", description: "Milk dumplings in sugar syrup", price: 140, available: true, isVeg: true, stockTracked: false },
  { id: "p-r12", tenantId: "t-royal-restaurant", categoryId: "cat-r6", name: "Masala Lassi", description: "Spiced yoghurt drink", price: 160, available: true, isVeg: true, stockTracked: false },
];

const pizzaCategories: Category[] = [
  { id: "cat-p1", tenantId: "t-pizza-house", name: "Classic Pizzas", sortOrder: 1 },
  { id: "cat-p2", tenantId: "t-pizza-house", name: "Signature Pizzas", sortOrder: 2 },
  { id: "cat-p3", tenantId: "t-pizza-house", name: "Sides", sortOrder: 3 },
  { id: "cat-p4", tenantId: "t-pizza-house", name: "Beverages", sortOrder: 4 },
];

const pizzaProducts: Product[] = [
  { id: "p-p1", tenantId: "t-pizza-house", categoryId: "cat-p1", name: "Margherita", description: "Classic tomato and mozzarella", price: 280, available: true, isVeg: true, stockTracked: true, stockQty: 35, lowStockThreshold: 10 },
  { id: "p-p2", tenantId: "t-pizza-house", categoryId: "cat-p1", name: "Farmhouse", description: "Loaded with garden veggies", price: 320, available: true, isVeg: true, stockTracked: true, stockQty: 28, lowStockThreshold: 10 },
  { id: "p-p3", tenantId: "t-pizza-house", categoryId: "cat-p1", name: "Pepperoni", description: "Classic pepperoni pizza", price: 380, available: true, isVeg: false, stockTracked: true, stockQty: 4, lowStockThreshold: 10 },
  { id: "p-p4", tenantId: "t-pizza-house", categoryId: "cat-p2", name: "Peri Peri Paneer", description: "Spicy peri peri paneer pizza", price: 360, available: true, isVeg: true, stockTracked: true, stockQty: 20, lowStockThreshold: 10 },
  { id: "p-p5", tenantId: "t-pizza-house", categoryId: "cat-p2", name: "BBQ Chicken", description: "Smoky BBQ chicken pizza", price: 420, available: true, isVeg: false, stockTracked: true, stockQty: 15, lowStockThreshold: 10 },
  { id: "p-p6", tenantId: "t-pizza-house", categoryId: "cat-p3", name: "Garlic Bread", description: "Cheesy garlic breadsticks", price: 160, available: true, isVeg: true, stockTracked: false },
  { id: "p-p7", tenantId: "t-pizza-house", categoryId: "cat-p3", name: "Loaded Nachos", description: "Nachos with cheese and salsa", price: 190, available: true, isVeg: true, stockTracked: false },
  { id: "p-p8", tenantId: "t-pizza-house", categoryId: "cat-p4", name: "Coke", description: "Chilled soft drink", price: 60, available: true, isVeg: true, stockTracked: false },
];

export const CATEGORIES_BY_TENANT: Record<string, Category[]> = {
  "t-abc-cafe": cafeCategories,
  "t-royal-restaurant": royalCategories,
  "t-pizza-house": pizzaCategories,
};

export const PRODUCTS_BY_TENANT: Record<string, Product[]> = {
  "t-abc-cafe": cafeProducts,
  "t-royal-restaurant": royalProducts,
  "t-pizza-house": pizzaProducts,
};
