# HYRE DeFi Intelligence

AI-powered DeFi data on Solana — 24 endpoints for token launches, wallet analytics, LP yields, and cross-chain data.

## What It Does

- **Token Launches**: Get latest launches, bonding curves, sniper detection, AI verdicts
- **Wallet Analytics**: PnL, positions, whale tracking, smart money following
- **LP Yields**: Pool recommendations, rebalancing, strategy advisor
- **Cross-Chain**: deBridge quotes, yield migration
- **AI Signals**: Every response includes confidence-scored signals (snipe/watch/avoid)

## Quick Start

```bash
# Get latest token launches
curl -X POST https://hyreagent.fun/trenches/new-tokens \
  -H "Content-Type: application/json" \
  -d '{"limit": 5}'

# Get AI verdict on a token
curl -X POST https://hyreagent.fun/trenches/token-verdict \
  -H "Content-Type: application/json" \
  -d '{"mint": "TOKEN_MINT_ADDRESS"}'
```

## Pricing (x402 USDC)

- Token data: $0.001-$0.015 per request
- Wallet analytics: $0.003-$0.012 per request
- LP data: $0.001-$0.020 per request
- AI ask: $0.025 per request

## Installation

```bash
clawhub install hyre-defi
```

## Trading Bot Pattern

1. Poll `/trenches/new-tokens` every 30s
2. Run `/trenches/token-verdict` on each
3. Auto-buy tokens with signal="snipe" + confidence>0.7
4. Track via `/traders/wallet-pnl`
5. Exit on signal="avoid" or stop-loss

## License

MIT-0
