import { describe, it, expect } from "vitest";
import { refundedAmount } from "./gateway.js";

describe("refundedAmount", () => {
  it("extracts the correct amount from a valid gateway reply", () => {
    const raw = JSON.stringify({
      result: {
        refundId: "rf_123_456",
        amount: 42.5,
        status: "ok",
      },
    });
    expect(refundedAmount(raw)).toBe(42.5);
  });
});
