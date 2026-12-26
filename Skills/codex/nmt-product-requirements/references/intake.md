## The pipeline (S0 → S5)

```
S0  Intake & route ──────(human: market + language, mode, input path) ──► [no research path? → route OUT
     │                                                              to $nmt-market-research → $nmt-craft-value-proposition, OR take a manual
     │                                                              segment+Jobs+value to write fast]
S1  Select segment + Core Jobs ─(human: pick segment → pick Core Jobs)
     │
S2  Business context ────(human: ≤4 batched Qs — only the fields not already supplied)
     │
S3  CHALLENGE THE BUILD ─(human: pick the build subject — the original, or a more-effective way)
     │
S4  PRD generation ──────(functionality on the Critical Chain of Jobs + ~90% edge cases — no questions)
     │
S5  Assemble + self-critic + summary ──(human: optional tweaks)
```

Question budget: **3–5 human touchpoints**, fewer when an upstream artifact already carries the segment/value/context. The skill never runs research inside itself — it routes out for it (S0) or takes a manual segment+value. Quick mode runs S4 in a single pass.

---

## S0 — Intake & route

### Orientation (helicopter view) — print first, before any question
**Print the orientation block** (`PRODUCER-CONTRACT.md §1`) before the first `request_user_input`, in plain words, in the user's chosen document language:

> **What you'll get:** one build-ready PRD — what to build, who for, the moment that proves it works, the riskiest thing to validate first, and the full spec engineers and designers build against — in three reading depths.
> **The steps:** (1) a few questions about where you're starting from → (2) I pick up your segment + value (from upstream research, or from your description) → (3) I run a *"challenge the build"* gate — is building this even the right move, or is there a more efficient way to hit the same business goal? → (4) I write the PRD for whatever wins → (5) you get one document in three reading depths.
> **Where I work vs. where you decide:** I do the analysis, the challenge, and the spec. *You* pick the build subject and run the field validation — interviews, a fake door, a probe — before committing engineering time. I can't validate for you; I can only tell you what to check first.
> **Two modes:** *Quick* (default — no internet, ~5–10 min, reasoning only; good for a first spec from what you already know) · *Deep* (opt-in — subagents + web research, longer; refreshes competitor parity and stress-tests edge cases against real reviews; best on a top model with a web-research MCP).
> **Honest caveat:** this speeds up the *thinking*, not the *proving*. A PRD written in 10 minutes on guesses is a hypothesis to validate, not a green light to build — so before any requirement, validate the riskiest assumption.

End with *"Ready? First, a few questions."* and proceed to intake.

### How deep should the intake go? — ask this first
This is about the **number of questions** I ask you — independent of the Quick/Deep research mode below (that one is about internet + subagents). Ask it as the very first thing in intake:

> **First — how deep should I go? Pick one:**
> - **Just the essentials** — I ask the 3–4 questions that matter most, then deliver. Best for a fast first pass or when you're still exploring.
> - **The full interview** — I walk you through everything so we cover the most blind spots and you get the highest-confidence result. Best when the decision is expensive.

On **Just the essentials**, ask only the load-bearing fields and infer or defer the rest — for the PRD that means: where you're starting from, the segment + value (consumed or described in a sentence each), and the business goal. Skip or batch the materials/claims-ledger and business-context details into one short pass, and flag in the result anything that was inferred. On **The full interview**, run the complete intake below (materials, claims ledger, every business-context field). Either way, no canonical Job form is ever required from the user — describe the segment and value in plain sentences and the skill shapes the grammar internally.

### Market & language (both asked in intake — the market question is mandatory)

- **Market / geography + the customers' language.** *"Which market or country is this product for, and what language do your customers speak?"* Not optional, and not inferred from the user's own language: every example, competitor, channel, price anchor, regulation, and the tone of the PRD comes from **that** market. Never default to the US — or to Russia — when the user named another one; Central Asia is not Russia, the UAE is not the US. If an upstream artifact already names the market, confirm it in one line instead of re-asking.
- **Document language.** Default **English**. If the user writes in another language, offer to work in it (English (Recommended) / their language; for another language, ask directly in chat). Hold the choice in context. The PRD uses the chosen language; canon files and source URLs stay as-is.

**If neither chat nor structured questions are available, use defaults.** Announce the defaults in one line at the top of your answer — *"Running with defaults: Quick mode, market: {detected from the files or the prompt}, document language: English, output: Markdown at the default path. Rerun with parameters in the prompt to change, e.g. `$nmt-product-requirements deep, market: Kazakhstan, output: HTML`."* — then proceed, and flag in the result anything those missing answers left as a guess.

### One batched `request_user_input`

```
Q1 "Where are you starting from?  (No prior research is fine — option D is a first-class door.)"
  - "Skip research — I'll just describe my segment & value"  → Path D (fast path — describe it yourself; the default for a first run)
  - "I have a $nmt-craft-value-proposition result"   → Path A (best — segments AND value present)
  - "I have a $nmt-market-research result"            → Path B (segments present; value not yet crafted)
  - "I haven't done research and want to"         → Path C (ROUTE OUT — run the chain first)

Q2 "Which market / country is this for, and what language do your customers speak?"
  → free text (mandatory — skip only if an upstream artifact already says, then confirm it)
  Every example, competitor, channel, price anchor and the PRD's tone come from this market.

Q3 "Mode?  (separate from the intake-depth choice above — this is about internet)"
  - "Quick (default — fast, no internet)"
  - "Deep (subagents + web parity check)"

Q4 "Output format?"  (PRODUCER-CONTRACT.md §2)
  - "Markdown (default — faster to generate; opens anywhere)"
  - "HTML (a bit slower; easier to read — collapsible sections + working
     in-page navigation; all source and drill-down links stay clickable)"

Q5 "Where to save the result?"  (PRODUCER-CONTRACT.md §5)
  - "Default — Skills-Results/{project}/product-requirements/…"
  - "A folder / path to match your repo (e.g., docs/specs/)"  → free text
  (Skip = default. One file per run regardless of location — Rule 4.)

Q6 (Paths A/B only) "Path to the upstream result file?"  → free text; Read it.
```

### Resolve the input path

**No prior research? Just describe your segment and the value — I'll flag where that's thin.** Describing it yourself (Path D) is a first-class door, not a fallback. The other three paths simply let you reuse work you've already done in another skill, so you don't repeat yourself.

- **Path D — describe it yourself (no research needed — the default for a first run).** For anyone who knows roughly who they're building for and what value they're creating and just wants the requirements. **Describe it in plain sentences — no special format required.** Collect, by description or dictation: the product (a sentence or two) + a URL if there is one; who it's for (the segment) and what makes them that group — a behaviour or characteristic, **not** demographics like age or income; the bigger result they're really after (their Big Job) and how they'd know it worked (their success criteria); in a sentence each, the **1–3 main tasks** this customer is trying to get done with the product (its **Core Jobs**) — I'll shape these into the formal version internally; **the value** — what makes it worth switching, and roughly how (this stands in for a `$nmt-craft-value-proposition` run); a few known alternatives if you have them (what they use today); and the business goal. I fix the grammar behind the scenes (splitting any task that's really two, dropping demographics that aren't causal, turning adjective-value into concrete value). Then straight into S1→S5. The result flags up front that it was generated from a described segment + value, not a research-backed one.
- **Path A — reuse a `$nmt-craft-value-proposition` result (richest input).** Read it. Its implementation spec already carries the product shape, the feature table, the step-by-step path and where the moment-it-feels-worth-it fires, cost-to-build & cheapest probe, unit-econ direction, and who it's explicitly not for — **plus** the target segment, the bigger result they're after (Big Job), competitors, proof, and the riskiest-assumption cards in the body. **Segments AND value are both present.** Most of S1/S2 is already answered; confirm rather than re-ask, then go to S3.
- **Path B — reuse a `$nmt-market-research` result.** Read it. Parse the target segment(s) (✅/⚠️), their main tasks + success criteria, bigger results they're after, competitors (direct/indirect/turnkey), where you win, and the action-first riskiest-assumption list — **carry all of it forward, never regenerate it.** The value layer is *not yet crafted*, so say so: *"You have segments but no crafted value proposition. Strongly recommended: run `$nmt-craft-value-proposition` on the target segment first — the PRD is much sharper from a real value hypothesis. Run it now, or proceed using the market-research differentiation hypothesis as the value direction?"* If the user proceeds, use it as the value direction; flag the reduced confidence at the top of the PRD.
- **Hand-off debt — ask what has since been validated (Paths A/B only — `PRODUCER-CONTRACT.md §4c`).** The upstream artifact carried its own list of things still unvalidated (its risk rows — segment, willingness-to-pay, value, channel assumptions). That debt travels down the chain; it is *not* silently dropped. Because this PRD is the closest-to-build artifact, ask once before building: *"Your {market-research / value-proposition} result rested on these unvalidated assumptions: {list them}. Which of these have you since checked in the field, and what did you find?"* Re-tag anything still unvalidated — it carries into this PRD's risk section (§7) and counts toward this PRD's validation debt (Layer 1), with the cheapest probe pointed at it. Anything the user confirms was validated is marked as such and drops out of the debt count.
- **Path C — no research yet, but you want to do it first (route out).** Reply: *"The right order is `$nmt-market-research` → `$nmt-craft-value-proposition` → back here. Run `$nmt-market-research` first (it finds and scores the segments), then `$nmt-craft-value-proposition` (it builds the value hypothesis + a build-ready spec), then return and pick Path A. Want me to open the `$nmt-market-research` input prompt now?"* Hand off and stop — this skill does not size markets or discover segments. (If you'd rather not wait, Path D lets you describe the segment and value and build now.)

### User materials, claims ledger, input-as-hypothesis gate, direction confirmation (all paths)

- **Materials — look before you ask, but ask before you read.** First check the working directory for files that look like product context: a `README` or product docs, an existing spec or PRD, customer surveys, store or site reviews, support and sales logs, interview notes, analytics or revenue exports, a deck, a roadmap. If any exist, **list them and ask permission before opening any of them**:
  > I can see files here that look like product context: `{list, ~10 max}`. Want me to read them so I don't ask you for things they already answer? **This context is processed only by your agent locally — it is not sent anywhere.**

  Read only after a yes, and only the approved files; if interactive confirmation isn't available, say which files you would use and ask for the go-ahead in the prompt rather than reading them silently. Then ask the open question once for anything outside the folder: *"Any other files, folders, or links I should use — a Notion export (markdown), past research, interview notes, your current site?"* Replay in two lines what you took from what you read, and ask only the gaps. Tag everything taken from any of it **[user data]** in-context — and **never silently carry a user's existing positioning, copy, or feature list into the PRD as a settled decision**: confirm first that it should carry over (it may be exactly what the challenge step should challenge).
- **User-claims ledger + input-as-hypothesis gate (`PRODUCER-CONTRACT.md §3`).** Collect every strong factual claim in the user's input — and every load-bearing input from the upstream artifact and the uploaded materials (a deck, a landing page, a codebase, the manually-described segment + value on Path D) — into an in-context ledger. **All of it is hypothesis, not fact** — a landing page is the team's belief about value, not proof customers want it; a stated segment + value can be the team's projection of the customer's Job rather than the customer's real one (the most expensive error). Tag each as **data** (measured / documented), **observation** (seen in interviews, sales), or **hunch** (belief, intuition — the default for anything from a deck / landing / the idea description). **Actively hunt the risks inside each load-bearing input** (don't just record it): is this customer-validated, or the team's belief about the customer? Does the stated Job / segment look like the customer's real Job, or the team's projection of it? Any internal contradictions, or guesses dressed as data? Hold the findings in context — they become the **"What you told me — and the risks I see in it"** block in Layer 2 (see the Layer-2 template), with the single worst one surfaced in Layer 1.
- **Hard gate (`PRODUCER-CONTRACT.md §3c`).** **No PRD scope, Core-Job selection, or challenge verdict may rest *primarily* on an unvalidated user input without the PRD saying so explicitly and pointing a RAT row at it.** If the build scope leans on a Job or value taken from the user's materials and not confirmed by customer evidence, that is named in §7 as the single most expensive risk, with the cheapest falsifying test attached — and it is the *"single riskiest thing to validate BEFORE building"* in Layer 1.
- **Direction confirmation.** Before S1, play the understanding back in one short block — *"Here's what I understood: {what we're building, for whom, the business goal, what's already decided vs open}"* — and confirm via one `request_user_input` (Confirm / Correct).

**Hold** the normalized input in context.
