import { describe, expect, it } from "vitest";
import { NotFoundError } from "../errors.js";
import { cartTotal, getCart } from "./cart.js";

describe("cart", () => {
  it("adds up price x quantity", () => {
    expect(cartTotal(getCart("c1"))).toBe(45);
  });

  it("throws NotFoundError for an unknown cart", () => {
    expect(() => getCart("nope")).toThrow(NotFoundError);
  });
});

describe("cart without items", () => {
  it("returns 0 for a cart without items", () => {
    expect(cartTotal(getCart("c2"))).toBe(0);
  });
});
