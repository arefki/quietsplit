# QuietSplit — private split bills on BNB Chain

Built for the **BNB Chain Privacy Hackathon — AnomaPay: Onchain Privacy Made Easy** track ($10,000 prize pool).

Split a bill, pay a creator, or run a small payroll without publishing who paid whom, or how much. A normal BNB Chain transfer exposes sender, receiver and amount forever; AnomaPay shields ERC-20 tokens inside an encrypted resource pool. QuietSplit is the friendly layer on top: familiar split-bill math, a locally generated private Pay Address, and real Pay Address validation — powered by the published `@anomaorg/anoma-app-sdk@2.0.1` with WASM initialization in the browser.

## What works today
- Create a private AnomaPay Pay Address locally (keyring never leaves the browser tab session).
- Split-bill calculator with per-person amounts.
- Validate recipient Pay Addresses with the real SDK (`isValidPayAddress`).

## Honest limits
Shielding, shielded balances and sends need Anoma backend/indexer/Envio access issued by Heliax (per Anoma docs). Without those credentials QuietSplit does not fake a completed payment; the production send path is: shield USDT via Permit2 → build transfer parameters → submit to backend → poll status.

## Run
```bash
npm install
npx vite build
python3 -m http.server 4173 -d dist
```
LLM-assisted project, as explicitly welcomed by the AnomaPay track.
