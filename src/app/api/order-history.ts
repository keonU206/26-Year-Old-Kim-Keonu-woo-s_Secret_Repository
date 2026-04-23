import type {
  CreateOrderRecordPayload,
  OrderRecord,
} from "../types/order";
import { sleep } from "../lib/sleep";

const STORAGE_KEY = "naengjang_goat__order_history_v1";

function read(): OrderRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as OrderRecord[]) : [];
  } catch {
    return [];
  }
}

function write(records: OrderRecord[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export async function listOrderHistory(): Promise<OrderRecord[]> {
  await sleep(100);
  return read();
  // return apiClient.get<OrderRecord[]>("/orders/history");
}

export async function saveOrderRecord(
  payload: CreateOrderRecordPayload,
): Promise<OrderRecord> {
  await sleep(200);
  const existing = read();
  const record: OrderRecord = {
    id: Date.now(),
    orderedAt: new Date().toISOString(),
    ...payload,
  };
  write([record, ...existing]);
  return record;
  // return apiClient.post<OrderRecord>("/orders/history", payload);
}

export async function deleteOrderRecord(id: number): Promise<void> {
  await sleep(100);
  const existing = read();
  write(existing.filter((r) => r.id !== id));
  // return apiClient.del<void>(`/orders/history/${id}`);
}
