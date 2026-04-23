import type { CreateIngredientPayload, Ingredient } from "../types/ingredient";
import { MOCK_INGREDIENTS } from "../lib/mock-data";
import { sleep } from "../lib/sleep";

let store: Ingredient[] = [...MOCK_INGREDIENTS];

export async function listIngredients(): Promise<Ingredient[]> {
  await sleep(200);
  return [...store];
  // return apiClient.get<Ingredient[]>("/ingredients");
}

export async function createIngredient(
  payload: CreateIngredientPayload,
): Promise<Ingredient> {
  await sleep(300);
  const nextId = store.reduce((m, i) => Math.max(m, i.id), 0) + 1;
  const created: Ingredient = {
    id: nextId,
    ...payload,
    monthlyAvgPrice: payload.monthlyAvgPrice ?? payload.price,
  };
  store = [...store, created];
  return created;
  // return apiClient.post<Ingredient>("/ingredients", payload);
}

export async function deleteIngredient(id: number): Promise<void> {
  await sleep(200);
  store = store.filter((i) => i.id !== id);
  // return apiClient.del<void>(`/ingredients/${id}`);
}
