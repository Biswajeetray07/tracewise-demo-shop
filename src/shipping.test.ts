import { describe, expect, it } from "vitest";
import { INTERNATIONAL, shippingCost } from "./shipping.js";

describe("shippingCost", () => {
  it("uses the country's flat rate", () => {
    expect(shippingCost({ country: "US" })).toBe(5);
  });

  it("accepts lower-case country codes", () => {
    expect(shippingCost({ country: "gb" })).toBe(9);
  });

  it("uses the international rate for other countries", () => {
    expect(shippingCost({ country: "BR" })).toBe(INTERNATIONAL);
  });
});

describe("shippingCost with undefined address", () => {
  it("uses the international rate when address is undefined", () => {
    expect(shippingCost(undefined as any)).toBe(INTERNATIONAL);
  });
});
