## S1 — Select segment + Core Jobs

**If a single target segment arrives from Path A (or a clear ✅ target segment from Path B, or the one segment described on Path D)** — skip the segment pick; confirm it in one line and go straight to Core-Job selection.

**Otherwise** present the segments on the table and ask:

```
Q "Which segment do we build for?"
  - [Segment 1 — one line: who they are + their dominant criteria]
  - [Segment 2 — …]
  - …
  - "None of these"
```

If the user picks **"None of these"**, the skill does **not** go discover a new market itself — it offers the two real options: *describe a different segment now (continue on the fast path), or run `$nmt-market-research` to find and score better segments and come back.* Never force a segment.

**Sanity-check the segment before building on it** (consuming is not the same as accepting — `segmentation.md §2, §7`; load that file if this check fires):

- **A purchase channel is not a segment.** *"Buys through tenders", "comes via the app store", "inbound vs outbound"* mixes people with different Core Jobs — a reseller and an end customer buying through the same tender want different outcomes and judge success differently.
- **An industry or vertical is not a segment when the Core Jobs and success criteria coincide.** Don't split a B2B base into *logistics / retail / manufacturing* unless the criteria genuinely differ; if they're the same, it is one segment that happens to span industries.
- **Every segment is defined by Core Jobs + success criteria (and their priority order).** If the cut you were handed is demographic, channel-based, or industry-based, either name the causal link from that cut to the Jobs and criteria, or merge it back into one segment.

If the check fails: say so to the user in one line, fix the cut in-context (merge, or re-cut by Jobs), and record it in Layer 2's *"what you told me — and the risks I see in it"* block. Never write requirements against a channel or an industry.

Then select the **Core Jobs** to design for (these are what the product performs fully — `job-graph.md §2`):

```
Q "Which Core Jobs of {segment} should the PRD cover?"
  - [Core Job 1 — When … I want to … with success criteria …]
  - [Core Job 2 — …]
  - "All of the above"
  - "I'll adjust"
```

Keep the focus tight — **1–3 Core Jobs**. Push back on "all of everything"; focus is the subtraction of non-focal Jobs (`subtraction.md §1`, `segmentation.md §9`). Hold the chosen segment + Core Jobs (canonical form, with success criteria) in context.

---

## S2 — Business context (only the gaps)

Gather only what an upstream artifact didn't already supply, in **one batch of ≤4** `request_user_input`. Skip any field already known.

- **Business goal / business Job** — why are we building this? (launch / grow an existing product / new feature / expand to a new segment). *This is the anchor the S3 challenge ladders up from.*
- **Constraints** — team, budget, build horizon (<2 wks / 1–2 mo / 3–6 mo / 6+ mo). Sets MVP-vs-full scope and the cheapest-probe framing.
- **Stage / traction** — idea on paper / interviews done / early users / live with traffic. Sets PMF context (`the-algorithm.md §5`).
- **Product type & monetization** — SaaS / mobile / service / marketplace / course; subscription / one-off / freemium / lead-gen. (B2B? → load `b2b.md` at the edge-case stage for the role-chain edge cases — not before.)

"Don't know" is fine — capture as a hypothesis (in context).
