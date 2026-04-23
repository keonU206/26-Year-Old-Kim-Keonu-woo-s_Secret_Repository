import type { LowStockItem, OrderItem } from "../types/order";
import { MOCK_LOW_STOCK } from "../lib/mock-data";
import { sleep } from "../lib/sleep";

export async function getLowStock(): Promise<LowStockItem[]> {
  await sleep(200);
  return [...MOCK_LOW_STOCK];
  // return apiClient.get<LowStockItem[]>("/orders/low-stock");
}

export async function confirmOrder(items: OrderItem[]): Promise<{ orderId: number }> {
  await sleep(400);
  return { orderId: Date.now() };
  // return apiClient.post<{ orderId: number }>("/orders", { items });
}
