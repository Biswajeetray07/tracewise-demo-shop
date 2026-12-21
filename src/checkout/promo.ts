import { round2 } from "../money.js";

/** A percentage discount code, valid until `expiresAt` (inclusive). */
export interface Promo {
  code: string;
  percent: number;
  expiresAt: string;
}

const promos: Promo[] = [
  { code: "WINTER15", percent: 15, expiresAt: "2099-12-31" },
  { code: "SPRING20", percent: 20, expiresAt: "2026-05-31" },
];

/** The promo for this code, or undefined if the code is unknown or expired. */
export function findPromo(code: string, now = new Date()): Promo | undefined {
  const wanted = code.trim().toUpperCase();
  return promos.find((p) => p.code === wanted && new Date(`${p.expiresAt}T23:59:59Z`) >= now);
}

/** The total after the promo's percentage discount. */
export function applyPromo(total: number, promo: Promo | undefined): number {
  if (promo === undefined) return total;
  const percent = promo.percent;
  return round2(total * (1 - percent / 100));
}
