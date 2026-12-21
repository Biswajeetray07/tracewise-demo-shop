/** What the payment gateway sends back for a refund (their v3 API). Source of truth. */
export interface GatewayReply {
  result: {
    refundId: string;
    amount: number;
    status: "ok" | "declined";
  };
}

/** Pretend payment gateway: returns the raw JSON body, like an HTTP response. */
export async function callGateway(_route: "/refunds", body: { orderId: string; amount: number }): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 5));
  const reply: GatewayReply = { result: { refundId: `rf_${body.orderId}_${Date.now()}`, amount: body.amount, status: "ok" } };
  return JSON.stringify(reply);
}

/** The refunded amount, read from the gateway's reply body. */
export function refundedAmount(raw: string): number {
  const reply = JSON.parse(raw) as GatewayReply;
  return reply.result.amount;
}
