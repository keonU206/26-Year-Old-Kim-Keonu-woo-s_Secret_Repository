import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteOrderRecord,
  listOrderHistory,
  saveOrderRecord,
} from "../api/order-history";
import type {
  CreateOrderRecordPayload,
  OrderRecord,
} from "../types/order";

const HISTORY_KEY = ["order-history"] as const;

export function useOrderHistory() {
  return useQuery({
    queryKey: HISTORY_KEY,
    queryFn: listOrderHistory,
  });
}

export function useSaveOrderRecord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateOrderRecordPayload) => saveOrderRecord(payload),
    onSuccess: (record) => {
      qc.setQueryData<OrderRecord[]>(HISTORY_KEY, (old = []) => [
        record,
        ...old,
      ]);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: HISTORY_KEY });
    },
  });
}

export function useDeleteOrderRecord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteOrderRecord(id),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: HISTORY_KEY });
      const prev = qc.getQueryData<OrderRecord[]>(HISTORY_KEY) ?? [];
      qc.setQueryData<OrderRecord[]>(
        HISTORY_KEY,
        prev.filter((r) => r.id !== id),
      );
      return { prev };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.prev) qc.setQueryData(HISTORY_KEY, ctx.prev);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: HISTORY_KEY });
    },
  });
}
