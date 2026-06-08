// HYRE DeFi Sniper Bot
const HYRE = "https://hyreagent.fun";

async function pollNewTokens() {
  const res = await fetch(`${HYRE}/trenches/new-tokens`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ limit: 10 })
  });
  return res.json();
}

async function getTokenVerdict(mint) {
  const res = await fetch(`${HYRE}/trenches/token-verdict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mint })
  });
  return res.json();
}

async function main() {
  console.log("HYRE Sniper Bot Starting...");
  const launches = await pollNewTokens();
  for (const token of (launches.data?.tokens || [])) {
    const verdict = await getTokenVerdict(token.mint);
    if (verdict.signal === "snipe" && verdict.confidence > 0.7) {
      console.log(`SNIPING: ${token.symbol} (${verdict.confidence})`);
    }
  }
}
main();
