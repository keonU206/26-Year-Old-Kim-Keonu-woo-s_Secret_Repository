import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CreateIngredientPayload, Ingredient } from "../types/ingredient";
import {
  createIngredient,
  deleteIngredient,
  listIngredients,
} from "../api/ingredients";

const INGREDIENTS_KEY = ["ingredients"] as const;

export function useIngredients() {
  return useQuery({
    queryKey: INGREDIENTS_KEY,
    queryFn: listIngredients,
  });
}

export function useAddIngredient() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateIngredientPayload) => createIngredient(payload),
    onMutate: async (payload) => {
      await qc.cancelQueries({ queryKey: INGREDIENTS_KEY });
      const prev = qc.getQueryData<Ingredient[]>(INGREDIENTS_KEY) ?? [];
      const optimistic: Ingredient = {
        id: Date.now(),
        ...payload,
        monthlyAvgPrice: payload.monthlyAvgPrice ?? payload.price,
      };
      qc.setQueryData<Ingredient[]>(INGREDIENTS_KEY, [...prev, optimistic]);
      return { prev };
    },
    onError: (_err, _payload, ctx) => {
      if (ctx?.prev) qc.setQueryData(INGREDIENTS_KEY, ctx.prev);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: INGREDIENTS_KEY });
    },
  });
}

export function useDeleteIngredient() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteIngredient(id),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: INGREDIENTS_KEY });
      const prev = qc.getQueryData<Ingredient[]>(INGREDIENTS_KEY) ?? [];
      qc.setQueryData<Ingredient[]>(
        INGREDIENTS_KEY,
        prev.filter((i) => i.id !== id),
      );
      return { prev };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.prev) qc.setQueryData(INGREDIENTS_KEY, ctx.prev);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: INGREDIENTS_KEY });
    },
  });
}
