import { describe, expect, it } from "vitest";
import { applyPromo, findPromo } from "./promo.js";

const today = new Date("2026-12-21T12:00:00Z");

describe("findPromo", () => {
  it("finds a valid code, whatever the case and spaces", () => {
    expect(findPromo(" winter15 ", today)?.percent).toBe(15);
  });

  it("returns undefined for an expired code", () => {
    expect(findPromo("SPRING20", today)).toBeUndefined();
  });

  it("returns undefined for an unknown code", () => {
    expect(findPromo("NOPE", today)).toBeUndefined();
  });
});

describe("applyPromo", () => {
  it("takes the percentage off", () => {
    expect(applyPromo(100, findPromo("WINTER15", today))).toBe(85);
  });

  it("rounds to 2 decimals", () => {
    expect(applyPromo(19.99, findPromo("WINTER15", today))).toBe(16.99);
  });
});

describe("applyPromo with undefined promo", () => {
  it("returns the original total when promo is undefined", () => {
    expect(applyPromo(100, undefined)).toBe(100);
  });
});

describe("tracewise retry check", () => {
  it("fails on purpose", () => {
    expect(1 + 1).toBe(3);
  });
});
