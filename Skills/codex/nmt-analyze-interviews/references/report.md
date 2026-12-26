## STAGE 6 — Assemble the report

Build the single file in this order (top attribution → disclaimers once → the sections below). Compute the **"What your calls are telling you"** Layer-1 block and the data-quality summary **last**, from the finished work — the Layer-1 block is the one-screen verdict (can the data answer the task · the top 2–3 segments with an anchor quote each · the single biggest data risk); §1 is its fuller breakdown.

**Scale the confidence you claim to the input you actually got — compute this, never reuse boilerplate.** Count the usable interviews (Clean + Directional) and the support weight per segment:

- **Thin input** — fewer than ~5 usable interviews overall, or a segment standing on less than ~2 support weight, or files that are notes and sales pitches rather than Job interviews. Then: put a warning line at the very top of the report — *"Thin input: {N} usable interviews out of {total}. Everything below is a hypothesis; numbers are ranges, not points."* — write every number as a range (*"2–4 of the 7"*, *"somewhere between a week and a month"*), label every segment *Hypothesis*, and list the **top 3 things that would raise accuracy most** (e.g. *"5 more interviews with people who paid in the last 90 days," "your churn export," "the Q2 sales-call recordings"*) in §9.
- **Enough input** — usable interviews behind every segment, and saturation reached at least in the top segment. Point figures are allowed then, each with its count and interview numbers.

This is computed from the files at hand and sits *on top of* the fixed disclaimers, which never change.

### Report structure

```markdown
{Thin-input warning line — only when the input is thin, per the rule above.}

## What your calls are telling you (read this first)
- **Can these interviews answer "{business task}"?** {Yes / partly / not yet} — {one line on why}.
- **The segments that showed up:** {top 2–3, most-supported first} — each one line, with how many interviews back it + one anchor quote.
  - {Segment name} ({Solid / Emerging / Hypothesis} — {n} of {N}: #{a}, #{b}, #{c}): {one line}. *"{anchor quote}"* — #{a}.
- **The single biggest data risk:** {e.g., "11 of 18 are hypothetical-heavy; segment sizes below are directional at best"}.

## 1. Data-quality summary
- Files analyzed: {N}. Type mix: {AJTBD x / partial y / non-AJTBD z}. Quality: {clean a / directional b / weak c / not-usable d}.
- **Can these interviews serve "{business task}"?** {Yes / partly / not yet} — {one line on the binding gap}.
- The single biggest data risk: {e.g., "11 of 18 are hypothetical-heavy; segment sizes below are directional at best"}.
- **How far to trust the numbers below:** {point figures / ranges only} — {the count that decided it}.
- {Any defaults assumed because interactive input wasn't available.}

## 2. Segments by Core Jobs
{Comparison table: Segment · Core Jobs (short) · dominant ranked criteria · confidence · interviews supporting ({n} of {N}, with the #s). Ordered by confidence.}

### {Segment name — tied to the Jobs and real criteria} — {Solid / Emerging / Hypothesis}
> **Confidence:** {level} — stands on {n} of {N} interviews: {#s with their per-interview confidence}.
**Persona (the causal criteria):** {one paragraph, then 3–5 causal-criterion bullets, each with the cause it drives and its count — "{criterion} — {n} of {N}: #…"}.
**Core Jobs:**
1. **When** {context + trigger + negative emotions}, **I want to** {expected outcome}, **with success criteria** {concrete, ranked}, **in order to** {Big Job + positive emotions}. — {n} of {N}: #{…}
**Big Jobs (motivation above the Core Jobs):** {…}
**Anchor quotes:** {1–3 verbatim, with the interview #}.
**Why this is one segment and not several:** {one line from the anti-pattern checklist — e.g. "three industries in here, same Core Job and same ranked criteria, so one segment, not three"}.

## 3. What they use today and where it falls short
{For each tool the segment hired: the tool · the set of tasks choosing it does for them (its core + micro tasks) · where it underperforms, each problem traced to the task it botched (task → tool → problem), each line with its count ({n} of {N}: #s). DIY counts as a tool. (Structurally: each tool is a Solution = label + the sub-graph it installs.)}

## 4. What they weighed before choosing
{The options they knew · how those compare · the named products plus a way in · their fears (their consideration set), each with its count. What they weigh before choosing, and what they'd need to learn or believe to switch.}

## 5. Value-creation hypotheses
{Underserved success-criteria intersections + a one-line mechanic direction per segment — no feature list. Each one names the counted criteria gap it answers. "What to build to deliver this is $nmt-craft-value-proposition's job."}

## 6. Single signals — verify before acting
{Everything said by exactly one person: the claim · who said it (#) · the verbatim quote · what would confirm it. A single vivid quote lives here, never inside a segment description.}

## 7. Hypotheses to validate (mine, not your interviews')
{Ideas the model added that appear in none of your files — each marked as the model's own, with the cheapest check that would confirm or kill it. Nothing here may be repeated elsewhere in the report as a finding.}

## 8. Source → segment map + per-interview appendix
{One row per source file, every file present exactly once — this is what makes counts like "16 deals in this segment" re-checkable:}

| # | File / deal | Type & quality | Assigned segment (or "unassigned — why") | Anchor quote | Serves the task? |
|---|---|---|---|---|---|

{Any count anywhere in the report must be reproducible by filtering this table. If it isn't, the count is wrong — fix it before shipping. Then, per file: Core Jobs found (+ per-Job confidence) · what's present · what's missing · the one decisive quality reason. In HTML, a <details> block.}

## 9. Gaps + what to interview next
{What the data can't answer for the chosen task; the top 3 inputs that would raise accuracy most; whom to re-recruit (past-payment screener); which segments need more interviews to move from Hypothesis → Emerging → Solid. Suggest preparing the next round of interviews with $nmt-chat.}
```

**Hand-off (`PRODUCER-CONTRACT.md §4c`).** End with the next step: a **Solid** segment + its value hypothesis → `$nmt-craft-value-proposition`; a live product to grow/fix → `$nmt-diagnose`; only **Hypothesis** segments → more fieldwork; prepare it with `$nmt-chat`.
