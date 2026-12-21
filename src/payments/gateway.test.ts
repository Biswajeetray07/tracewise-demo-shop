import { describe, it, expect } from "vitest";
import { refundedAmount } from "./gateway.js";

describe("refundedAmount", () => {
  it("extracts amount from GatewayReply", () => {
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
