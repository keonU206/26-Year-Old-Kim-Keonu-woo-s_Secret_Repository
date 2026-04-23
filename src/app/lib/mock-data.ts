import type { Ingredient, ProductData } from "../types/ingredient";
import type { LowStockItem } from "../types/order";
import { generatePriceHistory } from "./price-history";

export const INGREDIENT_CATEGORIES = [
  "전체",
  "육류",
  "채소",
  "소스/양념",
  "유제품",
  "기타",
] as const;

export const MOCK_INGREDIENTS: Ingredient[] = [
  { id: 1, name: "닭고기 (1kg)", category: "육류", price: 8500, unit: "kg", supplier: "A업체", monthlyAvgPrice: 8750 },
  { id: 2, name: "튀김가루 (1kg)", category: "기타", price: 3200, unit: "kg", supplier: "B업체", monthlyAvgPrice: 3300 },
  { id: 3, name: "식용유 (2L)", category: "기타", price: 12000, unit: "L", supplier: "C업체", monthlyAvgPrice: 11500 },
  { id: 4, name: "양파 (1kg)", category: "채소", price: 2500, unit: "kg", supplier: "A업체", monthlyAvgPrice: 2600 },
  { id: 5, name: "마늘 (500g)", category: "채소", price: 4800, unit: "g", supplier: "B업체", monthlyAvgPrice: 4650 },
  { id: 6, name: "간장 (1L)", category: "소스/양념", price: 5500, unit: "L", supplier: "D업체", monthlyAvgPrice: 5500 },
  { id: 7, name: "고추가루 (500g)", category: "소스/양념", price: 8900, unit: "g", supplier: "E업체", monthlyAvgPrice: 9200 },
  { id: 8, name: "치즈 (1kg)", category: "유제품", price: 15000, unit: "kg", supplier: "F업체", monthlyAvgPrice: 14500 },
];

function buildProduct(
  id: number,
  base: Omit<ProductData, "priceHistory">,
): ProductData {
  return {
    ...base,
    priceHistory: generatePriceHistory(base.kamisPrice, id * 37 + 11),
  };
}

export const MOCK_PRICE_DETAILS: Record<number, ProductData> = {
  1: buildProduct(1, {
    id: 1,
    name: "닭고기 (1kg)",
    category: "육류",
    image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&h=300&fit=crop",
    kamisPrice: 8900,
    kamisDate: "2026-04-14",
    sources: [
      { platform: "쿠팡", price: 8500, url: "https://www.coupang.com", logo: "🛒" },
      { platform: "네이버", price: 8800, url: "https://shopping.naver.com", logo: "🟢" },
      { platform: "마켓컬리", price: 9200, url: "https://www.kurly.com", logo: "🥬" },
    ],
  }),
  2: buildProduct(2, {
    id: 2,
    name: "튀김가루 (1kg)",
    category: "기타",
    image: "https://images.unsplash.com/photo-1556910110-a5a63dfd393c?w=400&h=300&fit=crop",
    kamisPrice: 3500,
    kamisDate: "2026-04-14",
    sources: [
      { platform: "쿠팡", price: 3200, url: "https://www.coupang.com", logo: "🛒" },
      { platform: "네이버", price: 3400, url: "https://shopping.naver.com", logo: "🟢" },
      { platform: "이마트몰", price: 3800, url: "https://emart.ssg.com", logo: "🛍️" },
    ],
  }),
};

export const MOCK_LOW_STOCK: LowStockItem[] = [
  {
    id: 1,
    name: "닭고기 (1kg)",
    category: "육류",
    currentStock: 5,
    optimalStock: 50,
    unit: "kg",
    urgencyLevel: "high",
    lastOrdered: "2026-04-10",
  },
  {
    id: 2,
    name: "튀김가루 (1kg)",
    category: "기타",
    currentStock: 8,
    optimalStock: 30,
    unit: "kg",
    urgencyLevel: "high",
    lastOrdered: "2026-04-12",
  },
  {
    id: 3,
    name: "식용유 (2L)",
    category: "기타",
    currentStock: 3,
    optimalStock: 10,
    unit: "L",
    urgencyLevel: "high",
    lastOrdered: "2026-04-09",
  },
  {
    id: 4,
    name: "양파 (1kg)",
    category: "채소",
    currentStock: 12,
    optimalStock: 40,
    unit: "kg",
    urgencyLevel: "medium",
    lastOrdered: "2026-04-11",
  },
  {
    id: 6,
    name: "간장 (1L)",
    category: "소스/양념",
    currentStock: 4,
    optimalStock: 15,
    unit: "L",
    urgencyLevel: "medium",
    lastOrdered: "2026-04-13",
  },
];
