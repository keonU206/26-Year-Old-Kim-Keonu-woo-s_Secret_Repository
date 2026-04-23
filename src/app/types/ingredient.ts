export type IngredientCategory =
  | "육류"
  | "채소"
  | "소스/양념"
  | "유제품"
  | "기타";

export type IngredientUnit = "kg" | "g" | "L" | "개";

export interface Ingredient {
  id: number;
  name: string;
  category: IngredientCategory;
  price: number;
  unit: IngredientUnit;
  supplier: string;
  monthlyAvgPrice: number;
}

export interface PriceSource {
  platform: string;
  price: number;
  url: string;
  logo: string;
}

export interface PricePoint {
  date: string;
  price: number;
}

export interface ProductData {
  id: number;
  name: string;
  category: IngredientCategory;
  image: string;
  kamisPrice: number;
  kamisDate: string;
  sources: PriceSource[];
  priceHistory: PricePoint[];
}

export interface CreateIngredientPayload {
  name: string;
  category: IngredientCategory;
  price: number;
  unit: IngredientUnit;
  supplier: string;
  monthlyAvgPrice?: number;
}
