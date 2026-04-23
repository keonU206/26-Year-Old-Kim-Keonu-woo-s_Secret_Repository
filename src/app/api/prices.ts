import type { ProductData } from "../types/ingredient";
import { MOCK_INGREDIENTS, MOCK_PRICE_DETAILS } from "../lib/mock-data";
import { generatePriceHistory } from "../lib/price-history";
import { sleep } from "../lib/sleep";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1506617564039-2f3b650b7010?w=400&h=300&fit=crop";

export async function getPriceDetail(id: number): Promise<ProductData> {
  await sleep(250);

  const detail = MOCK_PRICE_DETAILS[id];
  if (detail) return detail;

  const ingredient = MOCK_INGREDIENTS.find((i) => i.id === id);
  if (!ingredient) return MOCK_PRICE_DETAILS[1];

  const base = ingredient.monthlyAvgPrice;
  return {
    id: ingredient.id,
    name: ingredient.name,
    category: ingredient.category,
    image: FALLBACK_IMAGE,
    kamisPrice: base,
    kamisDate: "2026-04-14",
    sources: [
      { platform: "쿠팡", price: Math.round(base * 0.95), url: "https://www.coupang.com", logo: "🛒" },
      { platform: "네이버", price: Math.round(base * 0.99), url: "https://shopping.naver.com", logo: "🟢" },
      { platform: "마켓컬리", price: Math.round(base * 1.04), url: "https://www.kurly.com", logo: "🥬" },
    ],
    priceHistory: generatePriceHistory(base, ingredient.id * 37 + 11),
  };

  // return apiClient.get<ProductData>(`/prices/${id}`);
}
