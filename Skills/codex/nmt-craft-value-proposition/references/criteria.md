## S1 — Dominant success criteria + anchors  → GATE-1

**Objective.** Extract *all* success criteria from the target segment's Core Jobs, classify each on the six cost dimensions and the eight criteria-priority orders (`value-creation.md §8–§10`), and **rank to the 1–3 dominant criteria that define this segment.** Pull the §11 lead-mechanic shortlist for those criteria.

Procedure:

1. **List every success criterion** across the chosen Core Jobs. Each must have a *direction* (which axis: price / latency / comfort / privacy …) and a *level* (the threshold above which the customer feels value — `job-structure.md §8`). Rewrite adjectives into concrete criteria (*"fast"* → *"car arrives in under 4 minutes"*).
2. **Tag each criterion** by cost dimension (money / time / effort / cognitive load / negative emotion / Tax Jobs) and name the segment's **priority order** (speed-first / price-first / done-for-me-first / no-stress-first / reliability-first / control-first / status-first / privacy-first — or a 2–3 criterion combination).
3. **Rank to the dominant set** — the 1–3 criteria whose priority defines the segment. State *why* these dominate (from the persona's causal criteria), not just that they do.
4. **Map to lead mechanics** using `value-creation.md §11` (e.g. *done-for-me-first* → *Take the Job off the customer*; *no-stress-first* → *Remove negative emotions*). This shortlist seeds — does not cap — S3.
5. **Anchors:** capture the Big-Job ladder (each dominant criterion must ladder up to a Big-Job criterion), the alternatives list, and the segment's triggers.

**Segment-cut guard — run this before you accept the segment, and again before any sub-segment split.** The skill inherits a segment from upstream or from the user; it still has to check the cut, and it must never emit a new or refined segment that fails these three (this mirrors the canon — `segmentation.md §2`, `§7`):

- ▢ **How they buy is not a segment.** *"Buys through tenders," "comes via the marketplace," "enterprise sales"* puts people with completely different Core Jobs in one bucket — a reseller and an end customer sit inside the same tender and want different things. Cut by what they're getting done, not by how the money arrives.
- ▢ **Industry or vertical is not a segment when the Core Jobs and success criteria coincide.** Don't split a B2B segment into *clinics / logistics / manufacturing* unless the criteria and their priority order genuinely differ. Same jobs + same criteria = one segment that happens to span several industries.
- ▢ **Every segment is defined by Core Jobs + success criteria + the priority order over them.** If the cut you were handed is demographic, channel-based, or industry-based, either show the causal link to a different priority order over criteria, or merge it back and say you merged it.

**Output (held in context):** ranked dominant criteria (direction + level) · priority-order label · per-criterion cost dimension · lead-mechanic shortlist · Big-Job ladder · alternatives · the segment-cut guard verdict.

**GATE-1 acceptance criteria** (yes/no, evidence-cited):
- ▢ Criteria are concrete (direction + level), not adjectives.
- ▢ The *dominant* set (1–3) is identified with a causal rationale, not merely listed.
- ▢ Each dominant criterion ladders up to a named Big-Job criterion.
- ▢ Lead mechanics are drawn from the §11 map for this priority order.
- ▢ The segment-cut guard passed — the segment is not defined by purchase channel, by industry alone, or by demographics; any such cut was justified causally or merged.
- ▢ Criteria and alternatives come from the market the user named, not from a US default.
- **Hard checks:** every Core Job is a single `I want to + infinitive`; every external number carries a clickable link; every criterion carries its status (backed / derived / hypothesis) and any respondent-spoken number is labelled as that person's estimate.

## S2 — Job-Graph substrate (Micro + Critical Chain of Jobs)  → GATE-2

**Objective.** Build the surface the mechanics operate over: the Job Graph **one level below** the top 1–2 Core Jobs (the Micro Jobs the person performs in order to perform the Core Job), *and* the Critical Chain of Jobs (the graph projected onto a time axis) with break-points marked. Mechanics apply to a graph, not a Job in isolation.

For each of the top 1–2 Core Jobs (highest importance × frequency), generate the lower-level graph using this prompt:

```
Work according to Advanced Jobs To Be Done methodology.

Describe the Job Graph one level below the Core Job for segment
{SEGMENT_NAME + CAUSAL_CRITERIA} for product {PRODUCT_DESCRIPTION + URL}.

Core Job: {CORE_JOB in canonical When / I want to / in order to form with success criteria}

For every Job one level below the Core Job, output:
- when: { context · trigger · loaded Consideration Activators · negative emotions at State A }
- I want to {expected outcome: verb + noun}
  - success criteria: { concrete, direction + level }
- in order to {how this lower Job serves the Core Job above it}
- Problem(s) [if any] + strength on a 1–10 scale

Output 5–10 lower-level Jobs as a sequence (or parallel branches if the Core Job
has parallel sub-flows). Then project them onto the Critical Chain of Jobs and mark:
breaks · cycles · role hand-offs · time-gaps · Tax Jobs.
```

**Output (held in context):** 5–10 Micro Jobs per Core Job + the Critical Chain of Jobs with break-points flagged. This is the substrate S3 operates on.

**GATE-2 acceptance criteria:**
- ▢ Nodes are real Jobs (verb form), anchored to past performance — not future-tense fantasy (no Fake Jobs).
- ▢ The Critical Chain of Jobs marks at least the break / cycle / hand-off points.
- ▢ Levels are named and product-relative (Rule 20).
- ▢ "For what? / in order to do what?" resolves at every node (`job-graph.md §18`).
