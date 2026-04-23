import type { PricePoint } from "../types/ingredient";

function lcg(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

function formatDate(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function generatePriceHistory(
  basePrice: number,
  seed: number,
  days = 30,
): PricePoint[] {
  const rand = lcg(seed);
  const out: PricePoint[] = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const noise = (rand() - 0.5) * 0.16;
    const trend = Math.sin((days - i) / 5) * 0.04;
    const price = Math.round(basePrice * (1 + noise + trend));
    out.push({ date: formatDate(d), price });
  }
  return out;
}

export interface PriceAverages {
  monthly: number;
  weekly: number;
  current: number;
}

export function calculateAverages(history: PricePoint[]): PriceAverages {
  if (history.length === 0) return { monthly: 0, weekly: 0, current: 0 };
  const avg = (arr: PricePoint[]) =>
    Math.round(arr.reduce((sum, p) => sum + p.price, 0) / arr.length);

  return {
    monthly: avg(history),
    weekly: avg(history.slice(-7)),
    current: history[history.length - 1].price,
  };
}
