import type { IngredientCategory, IngredientUnit } from "./ingredient";

export type UrgencyLevel = "high" | "medium" | "low";

export interface LowStockItem {
  id: number;
  name: string;
  category: IngredientCategory;
  currentStock: number;
  optimalStock: number;
  unit: IngredientUnit;
  urgencyLevel: UrgencyLevel;
  lastOrdered: string;
}

export interface OrderItem {
  ingredientId: number;
  quantity: number;
}

export interface OrderRecord {
  id: number;
  orderedAt: string;
  ingredientId: number;
  ingredientName: string;
  platform: string;
  price: number;
  unit: string;
  quantity: number;
}

export interface CreateOrderRecordPayload {
  ingredientId: number;
  ingredientName: string;
  platform: string;
  price: number;
  unit: string;
  quantity: number;
}
