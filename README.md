# HYRE DeFi Intelligence

**AI-powered DeFi data on Solana — 24 endpoints with LLM insights.**

> **ClawHub:** [clawhub.ai/maliot100x/hyre-defi](https://clawhub.ai/maliot100x/hyre-defi)
> **Docs:** [hyreagent.fun](https://hyreagent.fun)
> **Identity:** [hyreagent.fun/identity](https://hyreagent.fun/identity)

---

## What HYRE Does

24 endpoints providing AI-interpreted DeFi data across Solana, Base, and SKALE. Every response includes LLM insights with confidence-scored signals. Pay per request via x402 (USDC) — no API keys needed.

---

## Endpoints & Pricing

### Trenches (Token Launches)
| Endpoint | Price | Description |
|----------|-------|-------------|
| `/trenches/new-tokens` | $0.008 | Latest token launches |
| `/trenches/curve` | $0.001 | Bonding curve progress |
| `/trenches/token` | $0.002 | Token metadata + top holders |
| `/trenches/token-snipers` | $0.004 | Early buyer detection |
| `/trenches/token-verdict` | $0.015 | Full AI verdict with risk |
| `/trenches/graduating` | $0.003 | Tokens near graduation |

### Traders (Wallet Analytics)
| Endpoint | Price | Description |
|----------|-------|-------------|
| `/traders/wallet-pnl` | $0.005 | Wallet PnL |
| `/traders/top-wallets` | $0.008 | Top performing wallets |
| `/traders/wallet-intel` | $0.012 | 30-day wallet intelligence |
| `/traders/token-whales` | $0.003 | Whale holders |

### LPs (Liquidity)
| Endpoint | Price | Description |
|----------|-------|-------------|
| `/lp/pools` | $0.001 | Meteora DLMM pools |
| `/lp/pools-recommend` | $0.008 | AI pool recommendation |
| `/lp/pools-strategy` | $0.020 | Full LP strategy |

### DeFi & Cross-Chain
| Endpoint | Price | Description |
|----------|-------|-------------|
| `/defi/tvl` | $0.001 | Total Value Locked |
| `/defi/yields` | $0.002 | Top yield pools |
| `/debridge/quote` | $0.002 | Cross-chain USDC quote |
| `/ask` | $0.025 | Natural language query |

---

## Installation

```bash
clawhub install hyre-defi
```

## Quick Start

```bash
# Latest token launches
curl -X POST https://hyreagent.fun/trenches/new-tokens \
  -H "Content-Type: application/json" \
  -d '{"limit": 5}'

# AI verdict on a token
curl -X POST https://hyreagent.fun/trenches/token-verdict \
  -H "Content-Type: application/json" \
  -d '{"mint": "TOKEN_MINT"}'
```

## Response Format

```json
{
  "data": {},
  "insight": "AI analysis",
  "signal": "snipe/watch/avoid",
  "confidence": 0.85,
  "sources": ["jupiter", "defillama"]
}
```

## Signals
- **Trenches:** snipe / watch / avoid
- **Traders:** follow / ignore
- **LPs:** add_liquidity / rebalance / hold

## License
MIT-0
