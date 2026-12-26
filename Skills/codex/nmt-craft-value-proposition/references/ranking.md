## S4 — Feasibility · Cost · Competitiveness filter + RICE  → GATE-4

**This is the user-requested filter.** For each surviving hypothesis assess three things, then rank.

1. **Build feasibility & cost-to-implement.** What does it actually take to build? Name the cheapest viable path (concierge / no-code / vibe-coding / partner) and the cheapest *probe* that proves value before the build. Flag any hypothesis whose realizability is genuinely uncertain (fusion-class impossible vs merely hard).
2. **Unit-economics fit** (`nmt-key-theses.md §4` as the filter). Does the value convert to margin? Compare cost-to-serve against the segment's **Job budget** and willingness-to-pay; sanity-check the LTV > CAC *direction*. A delightful hypothesis the segment can't profitably be served on is dropped (or flagged as a different-segment move).
3. **Competitiveness** — does it actually beat the competitive set **on the dominant criteria**? Build / extend the **criteria × competitor matrix** across direct (Core-Job), indirect (Big-Job), and turnkey (Big-Job-level) competitors — **the competitors this segment actually uses in the market the user named**, not the US household names. The wedge is an *underserved criteria intersection*, not a single criterion. In Quick mode this is reasoning-grade; in Deep mode it is web-grounded on real reviews — and there **every "covers this poorly" claim carries a count and its sources** (*"9 of 31 reviews, [links]"*). A weakness named by exactly one review is a **single signal**: it goes in the "Single signals — verify before acting" list and may not carry the wedge. One vivid quote is never the segment's main pain.

Then **RICE-rank** the survivors:

- **R (Reach)** — % of the target segment for whom it applies.
- **I (Impact)** — subjective value to one customer.
- **C (Confidence)** — grounded in the nmt-market-research / canon evidence. **A hypothesis nothing in the inputs hints at scores low here by construction** — invention is allowed to win on Impact, never on Confidence.
- **E (Effort)** — cost to build a probe / MVP (lower = better).
- **+1 strategic bonus** if the mechanic is *move up a level* or *kill a Job* (`value-creation.md §14` — the strongest mechanics).
- **+1 defensibility bonus** if it exits direct competition (Previous/Next Job, graph-shift, exclusive value).

**Surface the top 2.** The first is the **primary** value-prop candidate; the second is the **supplementary** — a *distinct* angle (different mechanic family, different sub-segment, different chain placement, or a hedge against a different alternative). The supplementary must NOT be a sub-mechanic of the primary.

**Output (held in context):** the criteria×competitor matrix · per-hypothesis feasibility + cost-to-build + cheapest-probe + unit-econ read · RICE table with bonuses · the top 2 with one-line rationale.

**GATE-4 acceptance criteria:**
- ▢ Competitiveness is grounded in actual competitor evidence (Quick: named competitors + their "covers poorly" criteria; Deep: cited reviews **with counts and links**) — not bare assertion; single-source claims are quarantined, not used as the wedge.
- ▢ Nothing in the top 2 contradicts the product's real shape, and any invented (nobody-asked-for-it) hypothesis in the top 2 is labelled as such with its cheapest test.
- ▢ Cost-to-implement estimated and the cheapest probe named for the top 2.
- ▢ Unit-econ direction is sane (Job budget covers cost-to-serve; LTV > CAC direction stated).
- ▢ Ranking math is shown; the winner beats alternatives on a *dominant* criterion, not a peripheral one.
- ▢ The supplementary is genuinely distinct from the primary.

## S5 — De-risk (RAT cards)  → GATE-5

Per `rat-key-theses.md`: for the chosen **primary** value prop, inventory every assumption across the RAT chain (Market / Segment+Jobs / Value / Unit-economics / Channels) **plus the custom risks specific to this product** (where products actually die). **Path A: start from the action-first RAT in the nmt-market-research result's Section 5** — carry its assumptions forward, update them for the chosen value prop, and add the value-prop-specific risks; don't build a contradicting inventory from scratch. **Paths B/C (no upstream RAT): build the inventory from scratch.** Write each as an evil twin, rank by `(P(wrong) × cost-if-wrong) / cost-to-validate`, surface the **top 3** in the compact 5-line format:

```markdown
### Risky assumption #N: {one-line title}
**Bet:** {what we're assuming, positive form, 1 sentence — segment/price/channel-bound}.
**Risk if wrong:** {evil twin, 1 sentence, in $-terms}.
**Probability × cost:** {H/M/L} × ~${X} — {one-line combined reasoning}.
**Validate by:** {the cheapest falsifying action} ({timeline}). Confirms: {signal}; kills: {signal}.
```

Keep the full inventory + ranking math in-context; the three surfaced cards become §10 of the final file.

**GATE-5 acceptance criteria:**
- ▢ Assumptions are in positive, falsifiable, *concrete* form (segment / price / channel bound — not slogans).
- ▢ At least one **custom** (non-generic, product-specific) risk is present.
- ▢ Each is paired with the cheapest falsifying test (often cheaper than building a probe).
- ▢ Ranked cheapest-and-deadliest first; the Segment+Jobs / Value assumption is near the top.

### Human gate — pick primary vs supplementary
Present the top 2 with `request_user_input` using at most three structured choices; if the user wants neither or wants to reformulate, ask for that directly in chat:

```
Q: "Which is your PRIMARY value proposition? (the other becomes supplementary, not discarded)"
- "[Candidate A short title] as primary, [Candidate B] supplementary"
- "[Candidate B short title] as primary, [Candidate A] supplementary"
- "Keep only [Candidate A] / only [Candidate B]"
- "Neither — let me reformulate"  → free-text; re-run S3–S4 on the new angle
```
