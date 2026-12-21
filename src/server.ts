// Demo shop API (port 5003): checkout and refunds.
import dotenv from "dotenv";
import express, { type NextFunction, type Request, type Response } from "express";
import { cartTotal, getCart } from "./checkout/cart.js";
import { applyCoupon, findCoupon } from "./checkout/coupon.js";
import { applyPromo, findPromo } from "./checkout/promo.js";
import { HttpError } from "./errors.js";
import { round2 } from "./money.js";
import { refundOrder } from "./orders.js";
import { shippingCost, type Address } from "./shipping.js";
import { loadTracewise } from "./tracewise.js";

dotenv.config({ quiet: true });
const tracewise = await loadTracewise("shop");

const PORT = Number(process.env["PORT"] ?? 5003);
const app = express();
app.use(express.json());
if (tracewise) app.use(tracewise.requestHandler());

interface CheckoutBody {
  cartId?: string;
  promoCode?: string;
  couponCode?: string;
  address?: Address;
}

// POST /checkout { cartId, promoCode?, couponCode?, address? } -> the price to pay
app.post("/checkout", (req, res) => {
  const { cartId = "c1", promoCode, couponCode, address = { country: "US" } } = (req.body ?? {}) as CheckoutBody;
  console.log(`Checkout for cart ${cartId}`);

  let subtotal = cartTotal(getCart(cartId));
  if (promoCode) {
    const promo = findPromo(promoCode);
    if (!promo) console.warn(`Promo code ${promoCode} not found or expired`);
    subtotal = applyPromo(subtotal, promo);
  }
  if (couponCode) {
    const coupon = findCoupon(couponCode);
    if (!coupon) console.warn(`Coupon ${couponCode} not found`);
    subtotal = applyCoupon(subtotal, coupon);
  }

  const shipping = shippingCost(address);
  console.log(`Cart ${cartId}: subtotal ${subtotal}, shipping ${shipping}`);
  res.json({ cartId, subtotal, shipping, total: round2(subtotal + shipping) });
});

// POST /orders/:id/refund -> refund a paid order through the payment gateway
app.post("/orders/:id/refund", async (req, res) => {
  res.json(await refundOrder(req.params.id));
});

if (tracewise) app.use(tracewise.errorHandler());
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  const status = err instanceof HttpError ? err.status : 500;
  res.status(status).json({ error: err.message, requestId: res.getHeader("x-request-id") });
});

app.listen(PORT, () => console.log(`Demo shop on http://localhost:${PORT}`));
