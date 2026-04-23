import { useMutation, useQuery } from "@tanstack/react-query";
import { confirmOrder, getLowStock } from "../api/orders";
import type { OrderItem } from "../types/order";

export function useLowStock() {
  return useQuery({
    queryKey: ["low-stock"],
    queryFn: getLowStock,
  });
}

export function useConfirmOrder() {
  return useMutation({
    mutationFn: (items: OrderItem[]) => confirmOrder(items),
  });
}
