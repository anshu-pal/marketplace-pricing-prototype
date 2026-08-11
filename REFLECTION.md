# Field notes — I turned out to be the user in the prompt

*Reflection on the live-session prototype, written after the fact. The prototype and the
stress test came first; the recognition came second. That ordering matters.*

## The accidental field test

I could not test Facebook Marketplace in time, so I used what I had already done. In July
2026 I listed my own IKEA TROTTEN desk (160×80, white top, anthracite legs) on my society's
reselling app: bought December 2025, retail ₹13,990, bill available, condition 9/10 in my
honest assessment. I listed at ₹9,750 — a price I got by asking a general AI assistant for
a fair number.

Zero enquiries in nine days.

## Why the advice failed

Looking at it through the stress test, the advice failed for the reasons it predicted:

- **No context.** The number came with no information about how many similar desks were
  listed near me, what they were asking, or what secondhand furniture actually clears at
  against retail. It was a number with no why.
- **No way to judge it.** Because there was no reasoning chain, I couldn't tell whether
  ₹9,750 was optimistic, fair, or already low. I had nothing to interrogate.
- **I anchored high** — because the desk feels new *to me*. Seven months, bill in hand,
  barely used. The advice had no mechanism to counter my anchor; it may have inherited it.

Worth being precise: the third failure is different in kind from the first two. Missing
context is the tool's fault. Anchoring is mine — the tool merely failed to break it. That
maps to the stress test's attack 5: not all mispricing starts as uncertainty. I had the
bill, the retail price, and a suggested number, and I still anchored. The hypothesis's
"both start as uncertainty" is incomplete, and my own listing is the counterexample.

## The seller feeling that became a design change

The second thing I felt as a seller: I *know* the condition is excellent and I have the
bill — but the listing gives me one line to say so. Condition I can prove and condition I
can claim look identical to a buyer. That frustration became the evidence chips in the
refined prototype: bill available, photo count, dated purchase, attached to the condition
step of the reasoning chain. Self-rating stays unverified (per DIRECTIONS.md, full
verification ranked last for this stage); lightweight evidence is the middle path.

## What the refined prototype says about my desk

Running my real inputs through the mock chain: retail ₹13,990 → −12% (7 months) →
−5% (condition 9/10) → no sold comparables (band widens, says so) → 6 competing desks
nearby asking ₹7,500–₹9,500 (mock supply, labelled) → **suggested ₹9,000–₹9,500**.

Below my real ask. The factors were not tuned to produce this. The prototype tells me in
one screen what nine days of silence told me slowly: at ₹9,750 I was the most expensive
of seven desks.

## Status of this evidence

One listing, one platform, no counterfactual. This is a specimen, not a sample — it
demonstrates the failure class exists and that I personally hit it; it proves nothing
about frequency. The claim it supports is narrow: advice-without-reasoning failed here in
exactly the modes predicted on paper before I recognized my own listing in them.

---

# Test plan

Three tests, ordered by cost. Each targets one load-bearing claim.

## Test 1 — Does the "why" change trust? (cheapest, tests the core hypothesis)

- **Claim:** the reasoning chain — not the number — is what turns a suggestion into trust.
- **Design:** moderated prototype test, ~8–12 sellers. Same item, same suggested range.
  Variant A: bare range. Variant B: range + expandable chain. Ask each participant to set
  their price, then probe: do you believe this range? What would you check before trusting it?
- **Measure:** price set relative to range; stated trust; whether B participants open the
  chain unprompted and reference specific steps.
- **Refutes the hypothesis if:** B sellers trust no more than A, or never open the working.

## Test 2 — Does competing supply move sellers off an anchored price?

- **Claim:** live supply context ("6 desks nearby asking ₹7,500–₹9,500") breaks price
  anchors better than a suggested range alone.
- **Design:** seller-side A/B in the prototype. Both variants show the same range; only
  one shows the competing-supply step. Participants bring (or are given) an item they
  believe is worth more than the range. Measure willingness to reprice and the price chosen.
- **Measure:** delta between initial anchor and final price, per variant.
- **Refutes if:** supply-step sellers hold their anchor at the same rate as controls.
  Watch for the failure mode where supply data reads as "race to the bottom" pressure and
  produces resentment instead of repricing (STRESS_TEST.md attack 4 / 7).

## Test 3 — Do evidence chips change buyer enquiry rates? (hardest, buyer-side)

- **Claim:** provable condition (bill, dated purchase, photos) outperforms claimed
  condition on enquiries.
- **Design (proper):** real listings with chips prominent vs. absent, randomized, measure
  enquiry rate. Needs a live platform and traffic — not available yet.
- **Design (scrappy proxy, available now):** relist the actual TROTTEN desk on the same
  society app at the chain's suggested price, with the bill and purchase date made
  prominent in the listing text. Sequential, not randomized — weak inference — but it
  produces a real-world signal for free, and the desk is still unsold.
- **Measure:** enquiries in 9 days, against the known baseline of zero.
- **Honest caveat:** the price *also* changes in the proxy, so it cannot isolate chips
  from price. It tests the prototype's combined advice, not the chips alone.

## What none of these test

The mock factors (−12%/7 months, −5%/9-10 condition, range spreads) remain invented
constants. No user test validates them; they need transaction data. The tests above check
whether the *shape* of the experience works — reasoning, supply context, evidence — not
whether the numbers are right.
