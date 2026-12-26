## Output

### Chat (always) — lead with the one move, then the ranked inventory

**Default is short. Lead with the single first move, then a tight, capped list — not a wall.** Open with the headline (1–3), then show the rest, capped. Depth is opt-in.

**Label every claim, and scale your confidence to what you were actually given.**
- **Three statuses, on every finding.** **Backed** — a number, quote, or file you showed me (cite which). **Derived** — it follows from what you told me (say from what). **My hypothesis** — the method's guess, marked as such. A number a person *said* ("60–70% of deals go through tenders") is **that person's opinion, not a measured figure** — label it that way and never repeat it back as a market fact. Anything the method invented that appears in none of your inputs stays in a separate **"hypotheses to check"** line, never inside a finding stated as fact.
- **Thin input, loud warning.** If there are no metrics, no customer data, and no files — just a description — open with one line: *"Thin input: no metrics or customer research here, so everything below is a hypothesis and the numbers are ranges, not points."* Give ranges instead of point numbers, and close with **the top 3 things that would most raise accuracy** (e.g., 5 interviews with churned payers · activation by weekly cohort · margin per customer). The more real input, the fewer hedges — confidence is computed from the input, not asserted.

1. **The goal, checked** — the task confirmed, or a reframed higher-leverage goal with the climb that justifies it (*"you asked how to lift X; the bigger result it really serves is Y, and that's the better thing to move"*).
2. **Tackle this first** — the single highest-leverage move and why, in one or two sentences.
3. **The cheapest way to check it** — every finding is a hypothesis; the one cheap test to run before committing. Then the route: the skill that does this first move + the exact next action (you launch it). See the routing table.

Then, the fuller picture — **capped and ranked, not a dump:**

4. **Top risks** — the top 3 weak spots, each traced to its real upstream cause (not the symptom), binding one first. Any others: one line each.
5. **Top growth moves** — the top 3 ways to grow, plain-first, one line each; any others as a single line. The moves, in plain terms (term in parentheses):
   - **remove a step they hate** — make an unwanted task disappear for the whole group, for good (**kill a Job**)
   - **grab what they do right before or after you** — own the must-do task just ahead of or just behind the one you already do (**Previous / Next Job**)
   - **do the bigger task for them** — make the bigger task the thing your product fully does, so a layer of small steps vanishes (**move up a level**)
   - **serve a nearby group you're ignoring** — a sibling task right beside what you do, for a group next door (**adjacent Small Jobs**)
   - **nail a need everyone handles badly** — a concrete bar the whole market underserves today (**underserved success criteria**)
6. **Risky assumptions in what you're already doing** — one row per current initiative: *what you're doing · what it quietly assumes · the assumption that sinks it if wrong · cheapest way to check.* (Omit if none described.)

**The one move + its cheapest check are the deliverable; the inventory is there if they want it.** Mark the **findings only this method surfaces** (§ the growth lens) so they don't get lost — they're the point.

### File (only if the user asks)
Default: write nothing. On request, write **one** file (Rule 4): `Skills-Results/{project}/diagnose/{YYYY-MM-DD_HH-MM}_{project}-diagnose-result.{md|html}` (custom path / format per `../../PRODUCER-CONTRACT.md §5, §2`). Contents = the chat blocks above + a short "what you told me, treated as hypothesis" note, with the Rule 3 disclaimers + Rule 23 attribution (`utm_source=diagnose&utm_medium=skill-artifact`).

- **Checkpoint as you go on a long run.** Write each finished block into that same one file as you complete it, rather than holding everything to the end — if the run is cut short by a limit, the work already done survives. Still one file (Rule 4); later blocks extend it.
- **HTML: tooltips on every term, and text a beginner can read.** In an HTML file, wrap each abbreviation and methodology term in `<abbr title="…">` the first time it appears — *RAT, ABCDX, CAC, LTV, Core Job, Critical Chain of Jobs, Aha moment*. **Hard rule: every tooltip and every line of the report must land for someone who has never heard of this methodology — everyday words, explained like to a smart 8-year-old, no abbreviation left unglossed.** If a tooltip needs a second term to explain the first, rewrite it in plain words.

---

## Routing table — finding → next skill (you launch it)

The diagnosis ends by pointing the first-move item at exactly one next skill (sometimes a short chain).

| First-move finding | Route | Handoff line |
|---|---|---|
| No paying customers yet / don't know the segment (PMF 0) | `$nmt-market-research` → then `$nmt-craft-value-proposition` | *"The constraint is discovery, not your funnel. Run `$nmt-market-research` to find and score the paying segments first."* |
| Segment unknown on a live base (ABCDX never run) | ABCDX (lightweight inline triage → run it properly), then back here or `$nmt-craft-value-proposition` | *"Run ABCDX on your paying base to find your A-segment — the rest depends on knowing who's profitable."* |
| Value weak / not noticeable / no differentiation | `$nmt-craft-value-proposition` | *"The constraint is value, not acquisition. Run `$nmt-craft-value-proposition` on your A-segment."* |
| Job/segment hypotheses unproven in the field | run AJTBD customer interviews (canon interview guide) · `$nmt-chat` to design the study | *"You're reasoning on unvalidated Jobs. Go run AJTBD interviews with past-payers — `$nmt-chat` can help you design the study."* |
| Know the value, need to build it | `$nmt-product-requirements` | *"The value is clear; the constraint is execution. Run `$nmt-product-requirements`."* |
| Acquisition / message / channel | `$nmt-craft-go-to-market` | *"Value is fine; the constraint is reaching them with the right message. Run `$nmt-craft-go-to-market`."* |
| Methodology question / wants to think it through | `$nmt-chat` | *"Let's think it through — `$nmt-chat`."* |
| Unit economics / monetization | (no dedicated skill yet) — diagnosis + `$nmt-chat` | *"The constraint is per-unit math; here's the shape of the fix — pressure-test it in `$nmt-chat`."* |

---

## Self-check before delivering the diagnosis

1. **Eager core loaded** — `ajtbd-key-theses.md` and `rat-key-theses.md` read this run (mandatory), plus `the-algorithm.md` + `nmt-key-theses.md`; staged files loaded only where their stage ran.
2. **The folder was offered first** — candidate context files listed and read only after a yes (with the local-processing notice), and the questions asked were the *gaps*, not what those files already answer.
3. **Market named before diagnosing** — the market/country and the customers' language were asked (or the assumed default was announced), and every example, competitor, and price anchor comes from that market.
4. **Every claim labeled** — backed / derived / my hypothesis on each finding; quoted numbers marked as that person's opinion; invented ideas kept in "hypotheses to check"; thin input flagged up front with ranges + the top-3 inputs that would raise accuracy.
5. **The goal was challenged, not accepted** — a 5-Whys climb up the business-Job graph ran; the output states the goal confirmed or reframed, with the climb.
6. **Led with the one move, then a capped inventory** — opened with the single first move + its cheapest check + the route; risks and growth moves shown top-3 each with any others one line, ranked, not dumped; nothing important dropped (the rest still appear, just lighter); current-initiative assumptions extracted (RAT) when initiatives were described.
7. **Walked top-down + swept the whole chain** — symptoms traced to upstream causes (a downstream metric not treated as the problem at that metric); the binding constraint is the highest broken node.
8. **Focus applied as priority, not as filter** — "tackle first" leads; the rest stay visible, ranked, as *next, not now*.
9. **Methodology's unique findings flagged** — the non-obvious results surfaced prominently.
10. **Segment reasoned by Jobs** — not a demographic, a channel, or an industry; ABCDX invoked for live bases.
11. **Local-vs-global named** — moves respect the user's appetite; a global move flagged founder/C-level only.
12. **Everything is a hypothesis** — a cheapest validation step per major finding; never reads as certain truth.
13. **Routed with a concrete handoff** — the first-move item points at exactly one next skill (or a short chain); you launch it.
14. **≤15 questions, adaptive** — only goal-challenging + risk/growth-narrowing questions asked; "I don't know" turned into a diagnostic signal; if questions weren't possible, the defaults used were announced up front.
