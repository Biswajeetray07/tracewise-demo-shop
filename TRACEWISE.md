# Rules for the Tracewise fix agent

How this shop must behave. Every fix must follow these rules.

## Behaviour
- Checkout must never crash because of user input or missing data.
- A missing, unknown or expired promo or coupon code means **no discount**: charge the normal price.
- A cart without items is an empty cart: its total is 0 (not an error).
- Shipping: a missing country uses the international rate (`INTERNATIONAL` in `src/shipping.ts`).
- The payment gateway's reply format is defined by `GatewayReply` in `src/payments/gateway.ts`. That interface is the source of truth.
- Money is rounded to 2 decimals with `round2()` from `src/money.ts`.

## Code changes
- Fix the cause, not the symptom. Never wrap code in `try/catch` just to hide an error.
- Do not change the JSON shape of any route's response.
- Do not change existing tests. Add new tests next to the code (`*.test.ts`).
- Do not add dependencies.
- Keep changes small and in the style of the surrounding code.
