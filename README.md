# Stellar Fee Lens

One-sentence pitch: see what a Stellar transaction will really cost right now,
before you sign it, using live Horizon fee statistics and your account's
claimable balances in one read-only page.

Built for **Stellar Hacks: Full Orbit** (DoraHacks, $10,000 in XLM across the
top 10 projects, submissions close 30 Dec 2026 03:00 WIB). This is a second,
separate entry from the same builder; the first (OrbitTide Escrow) is already
under review.

## What it does

- Fetches live fee stats from `horizon.stellar.org/fee_stats` (no key, no wallet).
- Shows last ledger base fee, capacity usage, and the fee percentiles a wallet
  should bid for slow / normal / fast inclusion.
- Looks up any public account's claimable balances and balances (read-only).
- Estimates total cost for a batch of N operations at each percentile.

## Run

Open `index.html` in a browser, or serve the folder: `python3 -m http.server`.
Tests: `node --test` (pure fee-math, no network).

## Honest limits

Read-only explorer tool. It does not sign or submit transactions, and fee
percentiles are estimates from recent ledgers, not guarantees.
