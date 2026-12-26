## S0 — Intake & Route

### Orientation (helicopter view) — print before any question
**First, the orientation block** (`PRODUCER-CONTRACT.md §1`) — print it before any question, in plain words:

> **What you'll get:** one document — your value proposition (what it is, who it's for, why they'd switch), the top-3 things to test before building, and a PRD-ready spec the next skill (`$nmt-product-requirements`) can build from.
> **The steps:** (1) a few questions about your segment + input → (2) I pull out what this customer wants most → (3) I generate many ways to create value and filter them on feasibility, cost, unit economics, and how well they beat competitors → (4) I rank them and surface a primary + a back-up value prop with test cards → (5) you get one document in three reading depths.
> **Where I work vs. where you decide:** I do the analysis, the invention, and the hypotheses. *You* pick the primary value prop and run the field validation — interviews, fake-door tests, first sales. I can't validate for you; I can only tell you what to check first and how.
> **Two modes:** *Quick* (default — no internet, ~10–15 min, reasoning only; good for a first cut and "did I miss a stronger angle") · *Deep* (opt-in — subagents + web research, longer; real competitor and review data; best on a top model with a web-research MCP).
> **Honest caveat:** this speeds up the *thinking*, not the *proving*. Every value prop here is a hypothesis until you check it in the field.

Then proceed to intake.

### If you can't ask questions — announce the defaults and go
If structured questions are unavailable, ask in chat. Only if neither channel is available, choose defaults, state them in one line at the top of your answer, and proceed:

> Running with defaults: Quick mode · intake depth: just the essentials · market: {the market your text points at — otherwise US, and I say so} · output: Markdown · saved to `Skills-Results/{product}/craft-value-proposition/…`. Rerun with parameters in the prompt to change any of it — e.g. `$nmt-craft-value-proposition deep, market Kazakhstan, output HTML`.

Every guess you had to make — especially **the market**, since it drives competitors, price anchors and examples — goes in the header and in the "What you told me — and the risks I see in it" block, so a wrong assumption is visible immediately instead of silently shaping the result.

### Intake depth — ask this first
The very first thing in the intake, before anything else. This is about the **number of questions** I ask you — it's independent of the Quick / Deep research mode (that's about internet + subagents, asked later). Ask via `request_user_input` (or plain chat):

> **First — how deep should I go? Pick one:**
> - **Just the essentials** — I ask the 3–4 questions that matter most, then deliver. Best for a fast first pass or when you're still exploring.
> - **The full interview** — I walk you through everything so we cover the most blind spots and you get the highest-confidence result. Best when the decision is expensive.

Hold the choice in context. **Just the essentials** → ask only the load-bearing questions (market + audience language — never skipped at any depth · input path · segment + the 1–3 main things they're getting done + business goal); infer or defer the rest (materials, claims ledger, hand-off debt), and note in `result.md` what was skipped. **The full interview** → run the complete intake below (materials, claims ledger, hand-off debt, direction confirmation). Either way the engine still builds the full eight-element Job structure internally.

### Language
Default **English**. If the user writes in another language, offer to work in it via `request_user_input` (English (Recommended) / their language; for another language, ask directly in chat). Hold the choice in context. The report uses the chosen language; canon files and source URLs stay as-is.

### Market & audience — mandatory, asked every run
Ask once, in the same breath as the language question: *"Which market or region are you selling into, and what language do the people you're selling to speak?"* Never infer it from the product's name, the user's language, or the fact that most examples you know are American.

Everything downstream comes from the market they name — the competitors you compare against, the price anchors, the willingness-to-pay read, the alternatives the customer really uses today, the regulations, the units and currency, and the examples in the write-up. **Kazakhstan is not Russia; the UAE is not the US; Brazil is not Portugal.** If they name a market you know only thinly, say so plainly and list what you'd want checked locally (real local competitors, local price levels, local channels). Only with no market named do you fall back to a US audience with US-context analogs.

### Determine input path
Lead with the standalone path — it is a first-class door, not a fallback. Open with: *"Tell me your customer group and what they're trying to get done — or point me at a `$nmt-market-research` result if you have one. Both work."* Then ask via `request_user_input`:

```
Q1: "How do you want to start?"
- "I'll describe my segment myself"         → path C: standalone manual intake (first-class)
- "I have a $nmt-market-research result file"   → path A: load and parse
- "I want to run $nmt-market-research first"    → path B: hand off, then come back
```

**Path A — nmt-market-research result loaded.** Ask for the result file path, `Read` it, parse the segment list. Then:

```
Q2: "Which target segment(s)?" (list the ✅/⚠️ segments parsed from the result)
- Pick 1 (recommended) or 2 (max). Push back on 3+.

Q3: "What's the active business goal?"
- "Launch a new product"
- "Reposition an existing product"
- "Expand an existing product into a new segment"
- "Other — I'll describe"
```

**Hand-off debt — what's been validated since (`PRODUCER-CONTRACT.md §4c`).** The nmt-market-research result carried a validation debt (its risky assumptions, the RAT in its Section 5). Ask once: *"That research left a list of unvalidated assumptions. Which of them have you since checked in the field — interviews, sales, a test — and what did you learn?"* Carry the answers in context: anything confirmed becomes evidence (cite how it was checked); anything still unchecked stays tagged unvalidated and flows into S5's RAT cards. Debt travels down the chain — it is not silently dropped.

**Path B — wants nmt-market-research first.** Reply: *"Good call if your market's still fuzzy — a `$nmt-market-research` run sharpens the value prop. Run `$nmt-market-research` (Quick or Deep), then come back here with the result file. Want me to open the `$nmt-market-research` input prompt now?"* Hand off. (Don't push this on anyone who'd rather just describe their segment — path C is a fully supported door.)

**Path C — describe your segment yourself (a first-class door, not a fallback).** Collect the input in plain words — **never ask the user to write a Job in any formal structure.** You collect plain answers and build the eight-element Job structure *internally* in the engine; the user only ever speaks normal English. Ask via plain-text prompts:

```
Required (plain words — no formal structure asked of the user):
- Product description (1–2 sentences) + URL if any
- Who's this for? Describe them by what they do and how they're set up,
  not their age/title — and what sets them off to look for a fix.
- In a sentence or two each: what are the 1–3 main things this customer is
  trying to get done, and how would they know it worked?
  Plain words — I'll structure it into the formal version (their Core Jobs).
- The bigger result they're really after by doing those things (their reason / Big Job).
  For B2B, also the personal win for the individual making the call.
- Known alternatives — ≥3 ways this customer gets that result today (with URLs)
- Active business goal (launch / reposition / expand)
```

From these plain answers, build the eight-element Job structure internally (context · negative emotions · Consideration Set · trigger · expected outcome · success criteria · positive emotions · higher-level Job) and validate that internal structure against the invariants — **without** showing the formal grammar to the user. If something's missing or off, ask for it in plain words (e.g. *"is there a specific moment or event that sets this customer off to look for a fix?"*; *"you named two different things they're getting done there — let's take them one at a time"*) — never *"that Job has two infinitive verbs"* or *"that criterion is demographic." Translate the methodology check into a plain question.* Flag reduced confidence at the top of `result.md`: *"⚠️ Confidence reduced — value prop generated from a manual segment description, not a full nmt-market-research run."*

### Run options & output (all paths)

Ask as a Codex intake sequence. Use `request_user_input` for structured choices, split into calls of at most 3 questions across separate logical questions, and ask custom paths or other free-text answers directly in chat. If one logical question lists more than 3 choices, ask that entire question directly in chat; do not split one logical question across several `request_user_input` calls. Do not include an explicit Other option.

- **Mode** — Quick (default; fast; no internet) / Deep (subagents + web competitor mining).
- **Output format** (`PRODUCER-CONTRACT.md §2`) — Markdown (default; faster) / HTML (a bit slower; easier to read — collapsible sections + working in-page navigation; all source and drill-down links stay clickable).
- **Where to save the result** (`PRODUCER-CONTRACT.md §5`) — default `Skills-Results/{project}/craft-value-proposition/…` / or a folder path to match your repo (e.g., `docs/research/`). Skip = default. One file per run regardless of location (Rule 4).

### User materials, claims ledger, direction confirmation (all paths)

- **Materials.** Ask once: *"Any files or folders with material I should use — a Notion export (markdown), past research, interview notes, a strategy doc, your current site, a deck, a codebase?"* Read what's given; tag everything taken from it **[user data]** in-context. "Nothing" is a fine answer.
- **Files already sitting in the working folder — list them and ask before opening any.** Glance at the working directory for things that look like product context: a README or product docs, survey exports, review dumps, analytics CSVs, interview notes, existing landing copy, a pricing page. If any exist, name them and ask permission before reading a single one: *"I see these files that might help: {list}. May I read them? This context is processed only by your agent locally — it is not sent anywhere."* Read only the ones the user says yes to. Never open files on your own initiative.
- **Input-as-hypothesis gate (`PRODUCER-CONTRACT.md §3`).** Treat *all* input — the nmt-market-research result, the user's free-text claims, every uploaded deck / landing / codebase / past research — as **hypothesis, never established fact**. A landing page is the team's belief about value, not proof customers want it; the Job stated in a deck may be the team's projection, not the customer's real Job (the most expensive error). Don't just record the input — **actively hunt the risks inside it**: for each load-bearing input ask — is this customer-validated or the team's belief? Does the stated Job / segment look like the real one? Any internal contradictions, or guesses dressed as data? What must be true for it to hold, and is that checked? Hold the findings in context — they become the **"What you told me — and the risks I see in it"** block in Layer 2, with the single worst one surfaced in Layer 1. Never silently bake an unvalidated input into the wedge or the value prop.
- **User-claims ledger.** Collect the strong factual claims the user made (segment beliefs, competitor facts, "customers always…"), tag each as **data / observation / hunch** (ask in one batched question if unclear; hunch is the default for anything from a deck / landing / idea stream). User claims enter the pipeline as *hypotheses, never facts*: GATE-4's competitiveness check treats an unverified user claim as unsupported evidence, and a primary value prop resting mainly on a user hunch gets flagged in `result.md` with a RAT card pointed at that claim.
- **Hard gate.** No value prop or wedge may rest *primarily* on an unvalidated user input without the document saying so explicitly and pointing a RAT card at it. If the wedge is built on a Job taken from the user's materials and not confirmed by customer evidence, name that as the single most expensive risk.
- **Direction confirmation.** Before S1 starts, play the understanding back in one short block — *"Here's what I understood: {segment, Core Jobs, business goal, what's out of scope}"* — and confirm via one `request_user_input` (Confirm / Correct). Cheapest moment to fix a wrong direction.

**Output (held in context):** target segment + causal criteria · Core Jobs (canonical form, "in order to" not "so that") · Big Jobs (+ personal Big Job for B2B) · known alternatives/competitors (direct · indirect · turnkey) · the nmt-market-research why-we-win line & first mechanic guess (path A) · user materials + claims ledger · mode · language · business goal.
