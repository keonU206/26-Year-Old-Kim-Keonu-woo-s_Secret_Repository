import { useMemo } from "react";
import { usePriceDetail } from "./usePriceDetail";
import { calculateAverages } from "../lib/price-history";

export function usePriceHistory(id: number | undefined) {
  const query = usePriceDetail(id);

  const averages = useMemo(() => {
    if (!query.data) return { monthly: 0, weekly: 0, current: 0 };
    return calculateAverages(query.data.priceHistory);
  }, [query.data]);

  return {
    history: query.data?.priceHistory ?? [],
    averages,
    product: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
  };
}
