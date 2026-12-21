import { NotFoundError } from "./errors.js";
import { callGateway, refundedAmount } from "./payments/gateway.js";

export interface Order {
  id: string;
  total: number;
  status: "paid" | "refunded";
}

const orders = new Map<string, Order>([
  ["o1", { id: "o1", total: 45, status: "paid" }],
  ["o2", { id: "o2", total: 19.99, status: "paid" }],
]);

export function getOrder(id: string): Order {
  const order = orders.get(id);
  if (!order) throw new NotFoundError(`Order ${id} not found`);
  return order;
}

/** Refund a paid order through the payment gateway. */
export async function refundOrder(id: string): Promise<{ orderId: string; refunded: number }> {
  const order = getOrder(id);
  console.log(`Refunding order ${id} (${order.total})`);
  const raw = await callGateway("/refunds", { orderId: id, amount: order.total });
  const refunded = refundedAmount(raw);
  order.status = "refunded";
  console.log(`Order ${id} refunded: ${refunded}`);
  return { orderId: id, refunded };
}
