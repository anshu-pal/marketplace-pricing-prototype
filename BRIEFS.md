# Session briefs

The build instructions given during the live session, in order. Format per CLAUDE.md:
CONTEXT / POLICY / ACCEPTANCE / DO NOT INVENT.

---

## Brief 1 — v1 seller flow (post-listing)

**CONTEXT:** Secondhand marketplace; sellers underprice from uncertainty or overprice and
get silence. Chosen direction: optimise the seller experience once posted. Data available:
viewers, bidders, bids/nudges received.

**POLICY:** Marketplace helps sellers find the price that sells; goal is selling, even
slightly below ask. Two states: no enquiries (nudge to reduce and relist) and multiple
bids (nudge toward choosing the right buyer).

**ACCEPTANCE (implicit from scaffold rules):** happy path, one edge state, empty state;
kit components only; mock data; honest copy.

## Brief 2 — Stress test

Sceptical design panel attacks the hypothesis: "Underpricing and overpricing both start
as uncertainty at the moment of listing, and evidence (comparable sold items behind the
suggested range) turns a suggestion into trust." Required attacks: cold start, sparse or
wrong seller inputs, condition gaming, race to the bottom, emotional pricing, buyer-side
fairness, nudge vs. autonomy — each with failure scenario, likelihood, and how to check.
Then faults in the prototype itself. Verdict per item: CONFIRMED RISK / REFUTED /
NEEDS REAL-USER CHECK. Output: STRESS_TEST.md.

## Brief 3 — Fix P1 + directions

Fix the top stress-test fault (evidence asserted but never shown → show sold comparables
behind the suggestion). Generate five directions with genuinely different mechanisms —
excluding evidence-backed suggestion, reprice nudge, and offers/bidding — each with
mechanism, who it serves, strongest for, strongest against. Rank all nine including the
session's own; defend the top pick. Output: DIRECTIONS.md.

## Brief 4 — Refined prototype

**CONTEXT:** Not a rebuild. Evidence model = visible reasoning chain: retail (link or
manual) → age → condition → checked against sold comparables where they exist.

**POLICY:** Chain always shows step, number, source. Works without comparables (wider,
low-confidence band; never fake a comp). Suggestion, never enforcement — one honest line
of feedback on out-of-range prices, no blocking, no nagging. #1-ranked direction
(scheduled markdown) as an optional off-by-default layer. Buyer-side deal badge removed
per the stress-test conflict.

**ACCEPTANCE:** (1) range + expandable chain with mock figures; (2) source labels,
tappable comps; (3) cold-start 3-step chain with low-confidence label; (4) missing retail
→ manual or skip, skip widens and says why; (5) drop-schedule toggle with decline
preview; (6) renegotiate flow: offer vs. range and floor, counter once, accept/decline,
empty state; (7) empty states everywhere, loading state on the suggestion card.

**DO NOT INVENT:** real depreciation curves, real sold prices, ML/accuracy claims, fees.

## Brief 5 — Field-test listing

Replace the primary mock with the author's real item: IKEA TROTTEN desk, retail ₹13,990
(bill available), 7 months old, condition 9/10, listed elsewhere at ₹9,750 with zero
enquiries. Chain runs on real inputs; no verified comps exist so the band must be honest,
not filled with invented sales. New chain step: competing supply (mock, labelled) — active
listings as different evidence from sold comps. New: condition evidence chips (bill,
photos, dated purchase). The suggestion must land wherever the chain computes — no tuning
mock factors to flatter the author's own ask. Outputs: updated prototype, WALKTHROUGH.md,
then FIELD_NOTES.md with the test plan.
