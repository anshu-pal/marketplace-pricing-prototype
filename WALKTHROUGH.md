# Walkthrough script — seller pricing prototype

Audience: design panel / interview. Length: ~6 minutes. The prototype is greybox on purpose — the argument is the mechanism, not the pixels.

---

## 1. Frame the problem (30s)

"Sellers on a secondhand marketplace misprice in both directions — underprice out of uncertainty, or overprice and get silence. My hypothesis: both start as uncertainty at the moment of pricing, and evidence turns a suggestion into trust. I stress-tested that hypothesis on paper first, and then on a real listing of mine. What you're seeing is the version that survived both."

## 2. The field test — why this listing (45s)

*Open the listings screen. Point at the TROTTEN desk.*

"This is my actual desk. Seven months old, retail ₹13,990, bill in hand, condition 9/10. I listed it on a local reselling app at ₹9,750 — a price generic AI advice gave me — and got zero enquiries in nine days. The number wasn't insane. What was missing was context: nobody told me what I was competing against. That gap is what this design is built around."

## 3. The reasoning chain (90s)

*Open the desk. Let the loading state pass. Expand "How we got here."*

"The suggestion is never a bare number — it's a chain, and every step shows its figure and its source."

Walk the five steps aloud:

1. "Retail ₹13,990, from the product link — verifiable, not asserted."
2. "Seven months old, minus 12%. The percentage is a mock — I say so in the code, and in a real build this is where a learned curve goes."
3. "Condition 9/10, self-rated — but look at the chips: bill available, four photos, dated purchase. Self-rating stays unverified; evidence attachments are the lightweight answer to 'I know it's a 9, how do I make a buyer believe it?'"
4. "No sold comparables — and the system says so. The band gets wider and lower-confidence. It never fills the gap with invented sales. This was the biggest fault my own stress test found in v1: the copy claimed evidence it never showed."
5. "Competing supply: six similar desks nearby asking ₹7,500–₹9,500. Active listings are different evidence from sold comps — sold items tell you what the market paid; live listings tell you why your price has to move today. This is exactly the context my generic AI advice lacked."

## 4. The punchline (30s)

*Point at the range vs. the asking price.*

"The chain lands at ₹9,000–₹9,500. My real ask is ₹9,750 — above the range. The prototype tells me, in one line, what nine days of silence told me the slow way: at ₹9,750 I'm the most expensive of seven desks. I did not tune the mock factors to produce this; the chain computed it."

*Point at the feedback line under the price field.*

"And note the tone: one honest line, no blocking, no nagging. Suggestion, never enforcement — the seller autonomy finding from the stress test."

## 5. The optional schedule (45s)

*Open "Set up a schedule." Set floor ₹8,500, show the preview table. Point out it's off by default.*

"For sellers who don't want to babysit the listing: start price, floor, weekly pace — the price walks down on rules the seller wrote once. This came out of ranking nine directions; it won because it converts the unanswerable question 'what's the right price?' into two answerable ones: what would delight me, and what's my walk-away. After setup, zero nudges."

## 6. Cold start and offers (60s)

*Back to listings. Open the cane rocking chair.*

"The stress test's hardest attack: what happens with no data at all? The chair has no retail price and no comparables. The system asks for retail once — or lets you skip. Skip, and step one becomes a labelled marketplace estimate, and the band honestly widens. Three steps still produce a range. No fake comps, ever."

*Show the offer from Divya against the range; counter it.*

"When an offer arrives it's shown against the seller's range — and their floor, if they set one. Counter once, then accept or decline. One round, no haggling theater."

## 7. Close (30s)

"What I'd test next with real users: whether the chain actually changes trust — that's measurable, show the same suggestion with and without the working and watch adoption. What I know is untested: the mock factors, the supply data, and whether evidence chips shift buyer behaviour. The design's one commitment is that it never claims to know more than it does — and the prototype practices that: everything mock is labelled mock, on screen."

---

## Prep checklist

- Dev server running, listings screen loaded, toast dismissed.
- Demo order: desk → chain → price feedback → schedule → chair → skip retail → offer counter.
- If asked "why no buyer-side deal badge": it was cut deliberately — the stress test showed one estimate serving two opposed sides forces sellers to undercut the platform's own suggestion (STRESS_TEST.md, attack 6).
- If asked about the -12% age factor: mock, commented as mock, and the point of the chain is that a wrong factor is visible and challengeable — a bare number hides its errors.
