## STAGE 0 — Orientation (helicopter view) + language

**First, the orientation block** (`PRODUCER-CONTRACT.md §1`) — print it before any question, in plain words:

> **What you'll get:** one report — a GO (to validation) / NARROW / PIVOT decision, the segment to sell to first, why, the make-or-break risk, and how big the market is.
> **The steps:** (1) I check whether your folder already holds product context and ask before reading any of it, then a few questions about your idea → (2) I find and score the customer segments → (3) I size the market → (4) I pick where you can win and rank your strategic options → (5) you get one report in three reading depths.
> **Where I work vs. where you decide:** I do the analysis and the hypotheses. *You* pick the direction and run the field validation — interviews, sales, tests. I can't validate for you; I can only tell you what to check first.
> **Two modes:** *Quick* (default — no internet, ~3–5 min, reasoning only; good for a first cut and "did I miss something") · *Deep* (opt-in — subagents + web research, longer; real competitor/market/review data; best on a top model with a web-research MCP).
> **Honest caveat:** this speeds up the *thinking*, not the *proving*. Every number and segment is a hypothesis until you check it in the field.

Then **document language.** Default to **English**. If the user is writing in another language, offer to work in that language, then ask via `request_user_input` (English (Recommended) / their language; for another language, ask directly in chat). Hold the choice in context. All communication and the report use the chosen language; canon files and source URLs stay as-is.

> **If you can't ask, don't stall.** When neither chat nor structured questions are available, choose sensible defaults, **announce them at the top of your answer**, and proceed — never sit waiting for an answer that can't arrive:
> *"Running with defaults: Quick mode · intake: just the essentials · market: {detected} · output: Markdown · saved to `Skills-Results/…`. Rerun with parameters in the prompt to change any of these — e.g. `$nmt-market-research deep, market US, output HTML`."*
> The one default you may not quietly invent is the **market**: if nothing in the prompt or the folder names a country or region, say which market you assumed, ask the user to correct it, and mark every market-specific number low confidence.

---

## STAGE 1 — Product idea + context + assets

Collect in a short stream plus a Codex intake sequence: use `request_user_input` only for structured-choice questions, with at most 3 questions per call and 2-3 choices per question; ask free-text prompts directly in chat. Split the intake into as many calls as needed across separate logical questions, but do not skip required questions. If one logical question lists more than 3 choices, ask that entire question directly in chat; do not split one logical question across several `request_user_input` calls. Do not include an explicit Other option.

### Step 0 — How deep should the intake go? (ask this first)

The first question of the intake. This is about **how many questions I ask you**, and it is **separate from** the Quick / Deep research mode (Quick vs Deep is about internet + subagents and is asked later in Batch 1; this fork is only about the depth of our conversation up front). Ask it via `request_user_input` (or directly in chat) — not as a methodology question:

> **First — how deep should I go? Pick one:**
> - **Just the essentials** — I ask the 3–4 questions that matter most, then deliver. Best for a fast first pass or when you're still exploring.
> - **The full interview** — I walk you through everything so we cover the most blind spots and you get the highest-confidence result. Best when the decision is expensive.

- **Just the essentials** → ask **only** the 3–4 highest-value questions — what the product is, who you think buys it, and your goal (Step 1 stream + the stage, market + audience language, and business-type basics — the market question is asked here too, never skipped) — then **infer or skip** the rest. Don't run the assets-and-constraints capture (Step 4) or the user-claims ledger (Step 6) as separate steps up front; infer assets from the idea stream, treat the inputs as hypotheses silently, and you can surface a claims-and-risks pass after the first draft if it's worth it.
- **The full interview** → run the complete intake below (Steps 1–7), including the assets-and-constraints capture and the user-claims ledger.

Either way, the research itself is unchanged — same analysis, same output. The fork only changes how much I ask before I start.

### Step 1 — Idea as a stream (free text) — *both paths*
> Describe your idea as a stream — what it is, who it's for, what it does for them, and anything you already have going for it (technology, team, partners, traction).

### Step 2 — Batch 1: mode, output format, stage, country, business type — *both paths*
- **Mode** — Quick (default; fast; no internet) / Deep (subagents + web research). *(This is the research mode — separate from the intake-depth fork in Step 0.)*
- **Output format** (`PRODUCER-CONTRACT.md §2`) — Markdown (default; faster) / HTML (a bit slower; easier to read — collapsible sections + working in-page navigation; all source and drill-down links stay clickable).
- **Stage** — Idea / MVP / Launched / Scaling.
- **Market + audience language (mandatory — ask in both paths, never infer, never skip)** — *which country or region are you selling into, and what language do those customers speak?* Offer the likeliest options for this user plus "Other — I'll name it". If the answer is a region, ask which countries are in scope.
- **Business type** — B2C / B2B / Both B2C and B2B / B2B2C (true channel-through-business only).

> **Everything in the report comes from the market the user named.** Examples, competitors, channels, price anchors, regulation, buying habits, and tone are drawn from *that* market — never from the US or Russia by default. Neighbouring is not the same market: Central Asia (Kazakhstan, Uzbekistan, Kyrgyzstan) is not Russia, the UAE is not "global English", Brazil is not "LatAm in general". If your knowledge of the named market is thin, say so in the report, ask the user for local sources (Step 5), and mark the market-specific numbers as low confidence — never substitute a market you happen to know better. The **document language** (what the report is written in) and the **audience language** (what the customers speak) can differ — hold both.

### Step 3 — Batch 2: project context, segments, competitors, ambition — *full interview (in essentials, infer or skip; only ask "where to save" if needed)*
- **Look around the working folder first — *both paths*, run it even in "Just the essentials".** Before asking the user to describe anything, *list* (don't open) the files in the working directory that look like product context: a `README`, product or spec docs, survey exports, review dumps, analytics exports, interview notes or transcripts, pricing sheets, past research. If any exist, show the list and ask in one message: *"I found these files that look like context for your product: {list}. May I read them? This context is processed only by your agent locally — it is not sent anywhere."* **Open them only after a yes.** A "no" means don't open them; never read an unapproved file, and never fetch a URL found inside one without asking. (The live failure this fixes: the repo already held a README and a customer survey, and the skill asked the user to retype what was sitting right there.)
- **Project context & materials** — path / URL / Skip. Name what counts: *a folder or files with anything you already have — a Notion export (markdown), spreadsheets, past research, interview notes, a strategy doc, your current site.* (Quick: local paths via `Read`; Deep: also `WebFetch`.) Everything taken from the user's materials is tagged **[user data]** in-context and cited as such in the report.
- **Hypothesized segments** — "Yes, I'll describe" / "I don't know — find them" (default) / Skip.
- **Known competitors** — "Yes, I'll list them" / "I don't know — find them" (default) / Skip.
- **Ambition** — "I'll describe" (revenue / margin / timeframe) / Skip.
- **Where to save the result** (`PRODUCER-CONTRACT.md §5`) — default `Skills-Results/{project}/market-research/…` / or a folder path to match your repo (e.g., `docs/research/`). Skip = default. One file per run regardless of location (Rule 4).

### Step 4 — Batch 2b: assets & constraints (powers the pivot recommendation) — *full interview only*
*(In "Just the essentials", skip this question — infer the assets from the idea stream and project context, and note in-context that assets were inferred.)* Ask once (free text is fine), capturing the idea's **transferable assets and hard constraints** — used by the pivot sub-pipeline (STAGE 9):
> What does this idea have going for it that could carry into *other* markets? Name your (1) core technology / unique capability, (2) the team's expertise and unfair advantages, (3) resources already in hand — money/runway, partners, traction, distribution, data, brand, and (4) any hard constraints or non-negotiables (regulatory, geographic, ethical).

If the user skips, extract the assets from the idea stream and project context as best you can, and note in-context that assets were inferred.

### Step 5 — Adaptive clarifying questions (only the gaps that change the research) — *full interview (in essentials, ask at most the one gap that would flip the verdict)*
After Steps 1–4, scan the collected input for **gaps that would materially change the research** and ask about *those only* — up to ~5–7 targeted questions, batched via `request_user_input`, each with an explicit **"I don't have this info"** option. Skip this step entirely when the input already covers it. *(In "Just the essentials", ask at most the single gap that could flip the verdict, and otherwise infer.)* Candidate gaps:

- **Local vs global** — is the market local (one country/city, local channels, local competitors) or global? Deep mode: which *local* sources, marketplaces, or competitor names does the user already know? (The built-in web search often misses local-market players — user-named local sources are the workaround.)
- **Segment specifics** — anything the user already knows about who buys and why (from sales, support, interviews), even fragmentary.
- **Sizing logic** — when the market has no ready-made reports, agree the **calculation logic with the user before computing**: what is the licensable/billable unit (seats, screens, locations, transactions), what real-world object it attaches to, and what extrapolation path makes sense (e.g., software licensed per screen → screens per location → locations per vertical). Propose a logic; let the user correct it.
- **What NOT to do** — directions, segments, or framings the user has already ruled out.

**"I don't have this info" is a valid answer.** Record it in-context as an explicit assumption — the report then *marks the dependent numbers as assumptions* instead of silently inventing specifics.

### Step 6 — User-claims ledger + input-as-hypothesis gate (`PRODUCER-CONTRACT.md §3`) — *full interview as a step; in essentials, fold into the post-draft pass*
*(In "Just the essentials", don't run this as a separate up-front step — treat the inputs as hypotheses silently while analyzing, then surface the claims-and-risks pass after the first draft if it changes anything.)* Collect every **strong factual claim** the user made across Steps 1–5 (market insights, "everyone wants X", competitor facts, regulatory claims, segment beliefs) **and every load-bearing input from their uploaded materials** — a deck, a landing page, a codebase, past research — into an in-context ledger. **All of it is hypothesis, not fact** — a landing page is the team's belief about value, not proof customers want it. Tag each with its source — **data** (measured / documented), **observation** (seen in interviews, sales calls), or **hunch** (belief, intuition; this is the default for anything from a deck/landing/idea stream). If the source is unclear, ask in one batched question: *"Quick check on a few things you mentioned — for each, is it data you have, something you observed, or a hunch?"*

**Actively hunt for the risks inside the input** (don't just record it). For each load-bearing input ask: is this customer-validated, or the team's belief about the customer? Does the stated Job / segment look like the customer's real Job, or the team's projection of it (the most expensive error)? Any internal contradictions, or guesses dressed as data? Hold the findings in context — they become the **"What you told me — and the risks I see in it"** block in Layer 2 (see the Layer-2 template), with the single worst one surfaced in Layer 1.

Downstream rules (enforced in synthesis and self-critic):
- User claims and materials are **hypotheses, not facts**. They enter the analysis tagged, never silently merged with researched facts, and never silently baked into the wedge.
- **Deep mode:** load-bearing claims (anything the verdict, target-segment pick, or a pivot recommendation would rest on) get a web-verification attempt (≤2 fetches each, inside existing agent budgets). Confirmed → cite the source. Unconfirmed → keep the tag.
- **No verdict, target-segment pick, wedge, or pivot recommendation may rest primarily on a single unverified user input.** If it does, the report says so explicitly — *"this recommendation stands on your unverified input X; validate it first"* — names it as the single most expensive risk, and points the corresponding RAT row at that claim.

### Step 7 — Direction confirmation (before any research runs) — *both paths*
Before generating anything (Quick) or spawning any agent (Deep), play the understanding back in one short block: *"Here's what I understood: {product, market + local/global, who it's hypothetically for, what you already have, what's out of scope}. The research direction: {one sentence}."* Then one `request_user_input`: **Confirm / Correct (free text)**. On "Correct", update the held input and re-confirm once. This is the cheapest moment to fix a wrong direction — web research is the most expensive stage, and everything downstream builds on it.

**Hold** everything in context.
