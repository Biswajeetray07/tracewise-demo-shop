import { round2 } from "../money.js";

/** A fixed-amount discount code. */
export interface Coupon {
  code: string;
  amountOff: number;
}

const coupons: Coupon[] = [{ code: "WELCOME5", amountOff: 5 }];

/** The coupon for this code, or undefined if there is none. */
export function findCoupon(code: string): Coupon | undefined {
  const wanted = code.trim().toUpperCase();
  return coupons.find((c) => c.code === wanted);
}

/** The total after the coupon's fixed discount (never below zero). */
export function applyCoupon(total: number, coupon: Coupon | undefined): number {
  if (coupon === undefined) return total;
  const off = coupon.amountOff;
  return round2(Math.max(0, total - off));
}
