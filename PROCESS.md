# Process log

First-person record of how this work happened, from the live 45-minute session to the
deployed prototype. Everything below is what actually happened in this working session;
where something was planned but not done, I say so.

## 1. Live session build

I broke the prompt down on a whiteboard: who the product serves, the end-to-end flow,
constraints, and three directions. I chose the third, the seller experience once posted,
and built a first greybox flow with two states: no enquiries (a nudge to reduce and
relist) and multiple bids (help choosing the buyer). That version was later overwritten,
so the code is not in the history; the working rules it followed are.
Evidence: CLAUDE.md, BRIEFS.md (brief 1).

## 2. Stress test

I had a sceptical panel attack my hypothesis: seven attacks plus eight faults in my own
prototype, each with a verdict. Nothing was refuted. The finding that drove everything
after: my copy claimed evidence from sold items but never showed one. The hypothesis was
untestable as built.
Evidence: STRESS_TEST.md.

## 3. Directions I had missed

I generated five mechanisms I had not considered, then ranked all nine. My own ideas took
mixed results: the evidence-backed suggestion held second, the reprice nudge third, but
bidding fell to fifth because it does nothing for a listing with zero enquiries, and my
buyer-side deal badge came last because the stress test showed it forces sellers to
undercut the platform's own suggestion. A scheduled price drop, not my idea, won.
Evidence: DIRECTIONS.md.

## 4. Refine build

This ran as a written brief with seven acceptance criteria (brief 4 in BRIEFS.md). I
rebuilt the suggestion as a visible reasoning chain, each step with its figure and source,
working honestly with no comparables. I adopted the scheduled price drop as an optional,
off-by-default layer, and cut the deal badge entirely. Every mock constant is labelled
mock in code and on screen.
Evidence: src/pricing.jsx, src/App.jsx, BRIEFS.md (briefs 4 and 5).

## 5. My desk as the field test

I replaced the primary mock with my real IKEA TROTTEN desk, bought December 2025, listed
elsewhere at ₹9,750 on generic AI advice, zero enquiries in nine days. My failed listing
produced two design changes: a competing-supply step (the context that advice lacked) and
condition evidence chips (I could prove condition but had nowhere to show it). The chain
computed ₹9,000 to ₹9,500, below my own ask. I did not tune the factors to avoid that.
Evidence: REFLECTION.md, src/App.jsx.

## 6. Critique, then polish

A design critique found the mobile layout genuinely broken at 375px, which I had never
checked visually. The polish pass fixed that, made the chain the most designed surface,
and changed no claims, labels, or honesty lines.
Evidence: the "style: theme-second pass" commit.

Not done yet: the three user tests in REFLECTION.md, including relisting the desk. The
depreciation factors remain mock.
