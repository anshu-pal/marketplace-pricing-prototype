# Stress test — pricing prototype

Hypothesis under attack: "Underpricing and overpricing both start as uncertainty at the moment of listing, and evidence (comparable sold items behind the suggested range) turns a suggestion into trust."

Panel stance: sceptical by default. Verdicts: CONFIRMED RISK / REFUTED / NEEDS REAL-USER CHECK.

---

## Part 1 — Attacks on the hypothesis

### 1. Cold start: no comparables in a category

**Failure scenario.** A seller lists a hand-carved teak console. There are zero sold comparables in the category, or three sales from 18 months ago at wildly different prices. The system either shows nothing (no guidance — the exact uncertainty the product exists to remove) or shows a number derived from thin data dressed up as evidence. The second is worse: the hypothesis says evidence creates trust, which means fake evidence creates misplaced trust, and a seller who takes a bad suggestion and gets burned churns and tells people.

**Likelihood.** High. Furniture is a long-tail category; secondhand furniture more so. On a young marketplace, "fewer than 5 sold comparables" is the majority case, not the edge case. This is the default state of the product at launch.

**What it would take to check.** Pull the actual distribution of sold items per category-condition bucket from marketplace data. Count what fraction of new listings would land in a bucket with ≥N recent comparables. If the answer is under ~50%, the evidence-backed suggestion is a minority feature and the hypothesis needs a fallback story (ranges, "low confidence" labeling, or no suggestion at all).

**Verdict: CONFIRMED RISK.** The hypothesis is silent on what happens when there is no evidence, and that silence is where the product will live for its first year.

### 2. Sparse or wrong seller inputs

**Failure scenario.** The suggestion is only as good as photos, self-rated condition, and a purchase date the seller half-remembers. A seller uploads two dark photos, rates a water-damaged table 8/10, and skips dimensions. The system produces a confident-looking number from garbage inputs. Buyer shows up, sees the damage, deal collapses, both sides blame the platform — because the platform put its authority behind the price.

**Likelihood.** High. Sparse input is the norm on every listing flow that doesn't force completeness, and forcing completeness kills listing conversion. These two pressures are in direct conflict and the hypothesis doesn't acknowledge it.

**What it would take to check.** Audit a sample of real listings for input completeness and photo quality. Then test whether suggestion accuracy (vs. eventual sale price) degrades measurably with input quality. If it does, the suggestion needs a visible confidence level tied to input quality — which is a different, more honest product than "here is the fair price."

**Verdict: CONFIRMED RISK.**

### 3. Sellers gaming condition ratings

**Failure scenario.** Sellers learn that condition 9/10 yields a higher suggested price than 6/10 and rate accordingly. Everyone becomes 8+/10. Condition stops carrying signal, suggestions inflate, buyers learn the badge means nothing, and the trust the evidence was supposed to create inverts into distrust — of the platform, not the seller.

**Likelihood.** Medium-high. This is standard behaviour on any self-reported input tied to money (see: every "excellent condition" listing everywhere). It's slower than the first two failures because it requires sellers to learn the mechanism, but it's a ratchet: once condition inflation starts it doesn't reverse.

**What it would take to check.** Track the distribution of self-rated condition over time — drift toward the top of the scale is the tell. Cross-check against buyer-reported condition post-sale or dispute rates by rating band. Mitigations to test: photo-verified condition, buyer-confirmed condition after sale feeding back into seller credibility.

**Verdict: CONFIRMED RISK** (as a second-order effect; slower to arrive but structural).

### 4. Race to the bottom if everyone prices to the suggestion

**Failure scenario.** Suggestions are built from sold comparables. If most sellers accept the suggestion, most future comparables ARE the suggestion, minus the discount pressure of "price slightly below to sell faster." Each generation of comparables feeds a slightly lower next suggestion. The system becomes a price-depressing feedback loop wearing the costume of neutral evidence. Sellers eventually notice their category "always sells cheap here" and defect to channels where they set prices unanchored.

**Likelihood.** Medium. It requires high suggestion-adoption and enough volume for the loop to close, so it's not a launch problem. But the mechanism is real and it's the kind of thing that's invisible until it's entrenched — no single seller can see it happening.

**What it would take to check.** Simulate it: model suggestion adoption at 30/60/90% and see whether median category price drifts down over successive cohorts. In production: track median sale price per category over time, controlling for item mix, and compare against off-platform benchmarks. Also worth checking the mirror risk: whether the nudge-to-reduce (state 1 of the prototype) systematically fires more often than any nudge-to-increase, which would bias the whole system downward by design.

**Verdict: NEEDS REAL-USER CHECK** (mechanism is sound in theory; whether it materialises depends on adoption rates and item heterogeneity that can't be reasoned from an armchair).

### 5. Emotional pricing (sentimental value)

**Failure scenario.** A seller lists their late parent's armchair at ₹25,000. Fair price says ₹8,000. The evidence is correct and completely beside the point — the seller isn't uncertain, they're attached. The nudge ("similar items sold at ₹8,000") reads as the platform telling them their memory is worth ₹8,000. They don't reprice; they leave, insulted. The hypothesis fails at its root here: it assumes mispricing starts as uncertainty. Sometimes it starts as grief, and evidence doesn't convert grief into trust.

**Likelihood.** Medium in frequency (a minority of listings) but high in severity per incident — these are the sellers most likely to describe the product as heartless, and furniture is disproportionately sentimental compared to, say, electronics.

**What it would take to check.** Interviews with sellers of inherited/long-owned items. In product: detect the signature (price far above suggestion + seller declines nudge repeatedly) and test softer handling — acknowledging the item may be worth more to the seller than the market, offering "wait for the right buyer" as a legitimate strategy rather than treating above-suggestion pricing as an error to correct.

**Verdict: CONFIRMED RISK** for the hypothesis's scope claim ("both start as uncertainty" is refuted as a universal — some mispricing is fully informed); NEEDS REAL-USER CHECK for how much it matters in volume.

### 6. Buyer-side fairness: does the deal badge hurt sellers?

**Failure scenario.** The buyer side shows "good deal" indications. A seller prices at the suggested fair price; the badge shows neutral, not "good deal"; buyers — trained by the badge — skip anything not flagged green. Now the suggestion the platform gave the seller is the exact price at which the platform tells buyers "nothing special here." Sellers must undercut the platform's own suggestion to earn its buyer-side endorsement. The platform is arbitraging its own users' trust, and the moment a seller realises the same estimate powers both sides, the "neutral evidence" story collapses.

**Likelihood.** Medium-high if the badge ships as designed. This is a structural conflict of interest, not a tuning problem: one estimate serving two sides with opposed interests.

**What it would take to check.** Measure enquiry rates for listings at-suggestion vs. slightly-below-suggestion. If at-suggestion listings get materially fewer enquiries than the platform implied they would, the two features are fighting. Also A/B the badge itself: does its presence shift the clearing price of comparable items downward?

**Verdict: CONFIRMED RISK.** The two features as scoped are in tension by construction; the only question is magnitude.

### 7. Nudge-to-reprice vs. seller autonomy

**Failure scenario.** The stated principle is "goal is selling, even a little below price." That's the marketplace's goal — a marketplace earns on transactions, not on sellers holding out for the best price. A patient seller with a rare item is correctly serving their own interest by waiting; the nudge repeatedly frames their patience as a mistake. If the nudge escalates (badges, repeated prompts, "relist" pressure), the platform is optimising its take rate while wearing the costume of seller advice. Sellers aren't stupid; the ones who figure this out are the high-value ones.

**Likelihood.** Medium. One gentle nudge is fine. The risk compounds with every escalation the growth team will inevitably propose, because every metric (time-to-sale, transaction volume) rewards more aggressive nudging.

**What it would take to check.** Segment sellers by urgency (asked directly at listing: "sell fast" vs. "get the best price") and check whether nudge acceptance and post-sale satisfaction differ. If patient sellers who accepted the nudge later report regret ("I would have gotten more"), the nudge is extracting value from them. The honest version lets the seller declare their goal and calibrates the nudge to it — the current design assumes everyone wants speed.

**Verdict: CONFIRMED RISK** as designed (the prototype's principle explicitly encodes the marketplace's preference as the seller's); the mitigation (declared seller intent) is testable.

---

## Part 2 — Faults in the current prototype vs. the hypothesis

The hypothesis's load-bearing word is **evidence**. The prototype's central claim is that comparable sold items back the suggestion. Audit of what the prototype actually shows:

1. **The evidence claim is not backed anywhere.** The copy says "similar tables that sold recently were priced around ₹7,600" and "based on condition and similar sold items" — but no comparable is ever shown. No item, no photo, no sale date, no sold price. The number ₹7,600 is asserted, not evidenced. Under the hypothesis, this is the difference that turns suggestion into trust, and the prototype skips exactly that step. If the hypothesis is what's being tested, the prototype cannot test it. **Verdict: CONFIRMED — the prototype does not implement its own hypothesis.**

2. **Missing state: low/no-confidence suggestion.** Every listing has a clean `suggested` number. There is no state for "we don't have enough sold comparables to suggest a price" (attack 1). The cold-start majority case has no screen. **CONFIRMED RISK, unrepresented.**

3. **Missing state: seller declines the nudge.** The no-enquiries panel has one exit: reprice. There is no "keep my price" path, so the autonomy question (attack 7) can't even be observed in a user test — the prototype forces agreement. **CONFIRMED RISK, unrepresented.**

4. **Dishonest copy: "Listing bumped back to the top of search."** The prototype promises a search-ranking outcome the pricing system has no basis to guarantee, and the scaffold's own rule is "never promise what it can't verify." **CONFIRMED — copy overpromises.**

5. **Dishonest framing: "fair price."** The bids panel labels the estimate "fair price" — a moral claim. An estimate from sold comparables is a market clearing price, not fairness. The aside admits "estimates are a guide, not a guarantee," but the badges then grade real buyers' bids as "well below fair price" with the full confidence of a red badge. The hedging and the badging contradict each other. **CONFIRMED — framing overclaims relative to the stated uncertainty.**

6. **The bid-grading nudge steers with unverified authority.** The accept-modal warns a lowball is "well below the fair price estimate" and points at higher active bids. Reasonable — but those thresholds (100%, 90% of suggestion) are invented constants with no basis shown. A user test would be measuring trust in numbers that mean nothing. **NEEDS REAL-USER CHECK — but only after the thresholds are tied to something real, otherwise the test result is about theater, not evidence.**

7. **No representation of input quality.** The suggestion is identical whether the seller gave full details or nothing (attack 2). Mock data has no sparse-input listing. **CONFIRMED RISK, unrepresented.**

8. **The two nudges never conflict in the mock data.** The stale listing has zero bids; the active listing is fresh. The hard case — old listing, one lowball bid, seller must choose between repricing and accepting — is the scenario where the product's advice actually matters, and it isn't in the prototype. **NEEDS REAL-USER CHECK, currently untestable.**

---

## Summary

| # | Item | Verdict |
|---|------|---------|
| 1 | Cold start / no comparables | CONFIRMED RISK |
| 2 | Sparse or wrong seller inputs | CONFIRMED RISK |
| 3 | Condition-rating gaming | CONFIRMED RISK |
| 4 | Race to the bottom | NEEDS REAL-USER CHECK |
| 5 | Emotional pricing | CONFIRMED RISK (refutes "both start as uncertainty" as universal) |
| 6 | Deal badge vs. seller interest | CONFIRMED RISK |
| 7 | Nudge vs. seller autonomy | CONFIRMED RISK |
| P1 | Evidence never actually shown | CONFIRMED — prototype doesn't implement the hypothesis |
| P2 | No low-confidence state | CONFIRMED RISK |
| P3 | No decline-the-nudge path | CONFIRMED RISK |
| P4 | "Bumped to top of search" copy | CONFIRMED — overpromise |
| P5 | "Fair price" framing | CONFIRMED — overclaim |
| P6 | Invented badge thresholds | NEEDS REAL-USER CHECK |
| P7 | No input-quality representation | CONFIRMED RISK |
| P8 | Stale-listing-with-lowball case missing | NEEDS REAL-USER CHECK |

Nothing in this review was REFUTED. That is itself a finding: the hypothesis has not yet been put in a position where it could be refuted, because the prototype asserts evidence rather than showing it. The single highest-leverage fix is P1 — show two or three actual sold comparables behind the suggested range — because it makes the hypothesis testable and directly addresses attacks 1 and 2 (when comparables are thin or absent, showing them honestly reveals it).
