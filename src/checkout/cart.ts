import { NotFoundError } from "../errors.js";
import { round2 } from "../money.js";

export interface CartItem {
  sku: string;
  name: string;
  price: number;
  quantity: number;
}

/** As stored by the cart service: `items` is missing until something is added. */
export interface Cart {
  id: string;
  createdAt: string;
  items?: CartItem[];
}

const carts = new Map<string, Cart>([
  [
    "c1",
    {
      id: "c1",
      createdAt: "2026-12-01T10:00:00Z",
      items: [
        { sku: "MUG", name: "Coffee mug", price: 12.5, quantity: 2 },
        { sku: "TEE", name: "T-shirt", price: 20, quantity: 1 },
      ],
    },
  ],
  ["c2", { id: "c2", createdAt: "2026-12-02T09:30:00Z" }],
]);

export function getCart(id: string): Cart {
  const cart = carts.get(id);
  if (!cart) throw new NotFoundError(`Cart ${id} not found`);
  return cart;
}

/** Sum of price x quantity of all items. */
export function cartTotal(cart: Cart): number {
  if (!cart.items || cart.items.length === 0) return 0;
  return round2(cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0));
}
