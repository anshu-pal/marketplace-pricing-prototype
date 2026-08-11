# Marketplace seller pricing — whiteboard prototype

A live-session design exercise: help secondhand-marketplace sellers price items they are
uncertain about. Greybox fidelity on purpose — the argument is the mechanism, not the
pixels. The primary listing in the prototype is the author's real unsold desk, which
doubles as a field test of the problem itself.

**Hypothesis:** mispricing starts as uncertainty at the moment of pricing, and visible
evidence — a reasoning chain from retail price, age, condition, sold comparables, and
competing supply — turns a suggestion into trust.

## The prototype

Vite + React + Tailwind. A seller-side flow:

- **Suggested price as a reasoning chain** — every step shows its figure and source
  (product link / seller input / marketplace data / mock comps), expandable under
  "How we got here". Mock factors are labelled mock, in code and on screen.
- **Honest cold start** — no comparables means a wider, low-confidence band and a chain
  step saying so. Nothing is ever filled in with invented sales.
- **Suggestion, never enforcement** — any price is allowed; out-of-range gets one honest
  line, no blocking, no nagging.
- **Optional price-drop schedule** — start, floor, weekly pace, decline preview. Off by
  default; the seller writes the rules once, then no nudges.
- **Offers** — shown against the seller's range and floor; counter once, accept or decline.

```
npm install
npm run dev
```

## What is where

| File | What a reader finds |
|------|---------------------|
| [README.md](README.md) | This overview: the hypothesis, the prototype, how to run and deploy it |
| [PROCESS.md](PROCESS.md) | First-person chronological log of the work, with the evidence file for each step |
| [CLAUDE.md](CLAUDE.md) | The scaffold's working rules — greybox discipline, honest copy, brief format |
| [BRIEFS.md](BRIEFS.md) | The five build briefs from the live session, in order |
| [STRESS_TEST.md](STRESS_TEST.md) | Sceptical-panel attack on the hypothesis; 7 attacks + 8 prototype faults, verdict each |
| [DIRECTIONS.md](DIRECTIONS.md) | Five alternative mechanisms, all nine directions ranked, top pick defended |
| [WALKTHROUGH.md](WALKTHROUGH.md) | 6-minute presenting script |
| [REFLECTION.md](REFLECTION.md) | Reflection: the author was the user in the prompt. Plus the 3-test plan |
| [src/](src/) | The app: `App.jsx` (screens and mock data), `pricing.jsx` (reasoning chain and pricing cards) |
| [src/components/](src/components/) | `ui.jsx` — the seven-component UI kit everything is built from |

The commit history mirrors the session: scaffold → briefs → stress test → directions →
refined prototype → field-test listing → notes.

## Deploying

Standard Vite app — imports directly into Vercel or v0 (New Project → Import Git
Repository). Build command `npm run build`, output `dist/`. No env vars, no backend.

## Honest limits

All depreciation factors, comparables, and competing-supply figures are mock and labelled
as such. Nothing here claims validated accuracy; REFLECTION.md lists what would need
real-user testing and what needs transaction data.
