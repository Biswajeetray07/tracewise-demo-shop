import { describe, expect, it } from "vitest";
import { applyCoupon, findCoupon } from "./coupon.js";

describe("coupons", () => {
  it("finds a coupon, whatever the case", () => {
    expect(findCoupon("welcome5")?.amountOff).toBe(5);
  });

  it("takes the fixed amount off", () => {
    expect(applyCoupon(30, findCoupon("WELCOME5"))).toBe(25);
  });

  it("never goes below zero", () => {
    expect(applyCoupon(3, findCoupon("WELCOME5"))).toBe(0);
  });
});

describe("applyCoupon with undefined coupon", () => {
  it("returns the original total when the coupon is undefined", () => {
    expect(applyCoupon(30, undefined)).toBe(30);
  });
});
