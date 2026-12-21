# Tracewise demo shop

A small shop API (TypeScript, Express 5) used to demo and test
Tracewise error tracking and its AI fix agent.

- `POST /checkout` `{ cartId, promoCode?, couponCode?, address? }`: the price to pay
- `POST /orders/:id/refund`: refund a paid order through the payment gateway

## Run

```bash
npm install
cp .env.example .env   # PowerShell: Copy-Item .env.example .env
npm start              # http://localhost:5003
```

Crashes are reported to Tracewise when `.env` has a Tracewise API key and
`TRACEWISE_SDK_DIR` (the built SDK). The release sent with every error is the
current git commit.

## Checks (also run by GitHub Actions on every push and pull request)

```bash
npm run typecheck
npm run build
npm test
```

Rules for automated fixes: [TRACEWISE.md](TRACEWISE.md).
