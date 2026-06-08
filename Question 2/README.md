# Currency Swap

A polished DeFi-style currency swap interface built with React, TypeScript, and Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Scripts

- `npm run dev` — start dev server
- `npm run build` — typecheck and production build
- `npm run lint` — ESLint
- `npm run preview` — preview production build

## Data sources

- **Prices:** https://interview.switcheo.com/prices.json
- **Token icons:** [Switcheo/token-icons](https://github.com/Switcheo/token-icons/tree/main/tokens) (bundled under `public/tokens/`)

## Exchange rate

```
exchangeRate = fromToken.price / toToken.price
receiveAmount = inputAmount × exchangeRate
```

Example: 1 ETH at ~1646 USD price → ~1646 USDC at ~1 USD price.
