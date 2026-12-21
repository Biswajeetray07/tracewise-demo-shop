import { describe, expect, it } from "vitest";
import { NotFoundError } from "./errors.js";
import { getOrder } from "./orders.js";
import { callGateway, type GatewayReply } from "./payments/gateway.js";

describe("orders", () => {
  it("finds an order", () => {
    expect(getOrder("o1").total).toBe(45);
  });

  it("throws NotFoundError for an unknown order", () => {
    expect(() => getOrder("nope")).toThrow(NotFoundError);
  });

  it("the gateway answers a refund with the amount", async () => {
    const reply = JSON.parse(await callGateway("/refunds", { orderId: "o9", amount: 12 })) as GatewayReply;
    expect(reply.result).toMatchObject({ amount: 12, status: "ok" });
  });
});
