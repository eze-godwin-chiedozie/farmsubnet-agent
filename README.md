# FarmSubnet Agent — Bittensor Track 3: Build with Subnets
By Eze Godwin Chiedozie, Nigeria. A farm-coop agent for poultry, fishing and crop — equally, one farm growing together.
## What it does
Ask a plain question. The agent routes it across Bittensor subnet services and shows receipts:
- Weather risk (Zeus SN18 seam)
- Market signals (Desearch SN22 / Data Universe SN13 seam)
- Price direction (Cascade SN91 forecast seam)
- Plain-language decision + maths (Chutes SN64 inference seam)
## Run (no install, no keys, no spend)
Open `index.html` in a browser. Or: `node tests/run.mjs`
## Demo vs live — honest disclosure
Default is DEMO mode: deterministic sample data, clearly labelled on every receipt. Live mode needs the operator's own subnet API keys (env names in `src/subnets.js`); this repo ships no keys and spends nothing. AI-assisted build, disclosed. New work for this hackathon; farm-coop problem framing reused from author's earlier farm projects, code here is new.
## Submission pack
PLAN.md (official rules), DEMO-SCRIPT.md (video), PITCH.md (short pitch/GTM), CHECKLIST.md.

## Update 21 Dec 2026
- Three equal presets (poultry eggs / fishing pond fish / crop maize), editable price/forecast/cost/stock inputs, sell-now/keep quantities, margin + stock-value maths, input validation.
- Receipts now carry sample outputs per subnet seam, still DEMO-labelled.
- Tests expanded: `node tests/run.mjs` -> PASS 24/24 (verified 21 Dec 2026, Node v24).
- Submission/checkpoint paste draft: SUBMISSION-DRAFT.md. "Copy checkpoint summary" button generates paste-ready checkpoint text from a live run (DEMO label included). Official deadline re-verified: 19 Jan 2027 23:59 UTC+8 = 16:59 Lagos; USDC payout subject to winner KYC/sanctions.
