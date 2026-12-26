## S0 — Intake & route

### Orientation (helicopter view) — print before the first question (`PRODUCER-CONTRACT.md §1`)
Before any question, print this short orientation block in plain words, in the user's chosen language:

> **What you'll get:** one pack — ready-to-publish landing-page copy, ad/creative copy, and a GTM/growth plan (channels, lead magnets, viral loops, cross-sell / upsell / retention messaging).
> **The steps:** (1) a few questions + I read your upstream artifact → (2) I write the landing copy → (3) I write the ad/creative copy → (4) I build the channel & growth plan → (5) you get one pack in three reading depths.
> **Where I work vs. where you decide:** I write the copy and the channel hypotheses. *You* pick what to ship and run the field validation — A/B tests, real spend, real conversions. I can't prove a channel or a message works; I can only tell you what to test first.
> **Two modes:** *Quick* (default — no internet, ~10–15 min, reasoning only; good for a first draft) · *Deep* (opt-in — subagents mine real customer-review language + ground the competitor-firing in real Problems, longer; best on a top model with a web-research MCP).
> **Honest caveat:** this packages value into copy — it doesn't prove the value, the message, or the channel. Better copy on an unvalidated value claim only accelerates disappointment. Everything here is a hypothesis until you test it.

### If you can't ask questions — announce the defaults and go
If structured questions are unavailable, ask in chat. Only if neither channel is available, choose defaults, state them in one line at the top of your answer, and proceed:

> Running with defaults: Quick mode · intake depth: just the essentials · assets: all three (landing, ads, GTM plan) · market: {the market your text points at — otherwise US, and I say so} · output: Markdown · saved to `Skills-Results/{product}/craft-go-to-market/…`. Rerun with parameters in the prompt to change any of it — e.g. `$nmt-craft-go-to-market deep, market Kazakhstan, landing only, output HTML`.

**The market guess is the dangerous one here** — it decides channels, price anchors, competitors and tone. State the assumed market and audience language in the header of the pack and in the "What you told me — and the risks I see in it" block, so a wrong guess is caught before anyone ships the copy.

### Intake depth — ask this first (how many questions, separate from Quick/Deep mode)
Before anything else, ask how deeply to interview the user. This sets the **number** of intake questions; it is independent of the Quick/Deep research mode (which controls internet + subagents). Use `request_user_input` (or plain chat). Print verbatim:

> **First — how deep should I go? Pick one:**
> - **Just the essentials** — I ask the 3–4 questions that matter most, then deliver. Best for a fast first pass or when you're still exploring.
> - **The full interview** — I walk you through everything so we cover the most blind spots and you get the highest-confidence result. Best when the decision is expensive.

On **Just the essentials**: ask only the market-and-audience-language question (never skipped, at any depth), the input-route question, which assets you need, and the one or two missing facts that block the copy (who it's for · what they get · what they use today and why it's not enough). Infer or defer the rest; flag any inferred input at the top of the result. On **The full interview**: run the full intake below (claims ledger, hand-off debt, materials, the full normalize step).

### Language
Default **English**. If the user writes in another language, offer to work in it. Hold the choice in context. The copy uses the chosen language; canon files and source URLs stay as-is.

### Market & audience — the most important question in this skill, asked every run
GTM is where getting the market wrong costs the most: channels, price anchors, proof, tone and competitors are all local. **Ask before writing a single line of copy:** *"Which market or region are you selling into, and what language do the people you're selling to speak?"* Never infer it from the product name, from the language the user writes to you in, or from the fact that most examples you know are American.

Then obey the answer everywhere:

- **Channels** come from that market — the ad platforms, marketplaces, messengers, communities, review sites and press that people there actually use. Not the US default list, and not the Russian one because the user writes in Russian. **Kazakhstan is not Russia.**
- **Price anchors, currency, units, payment habits** come from that market.
- **The competitors you fire at** are the ones this segment really considers there — including local players you may need to look up (Deep mode) or ask about (Quick mode).
- **Tone, formality, humour, proof types** (regulator badges, local logos, local press) match that audience. The landing reads as written *by* someone in that market, not translated into it.
- If you know the market thinly, say so in one line and mark the channel table's local entries as "needs a local check" rather than inventing plausible-sounding local channels.

Note the market and audience language at the top of the result so nobody ships copy aimed at the wrong country.

### One batched `request_user_input`

```
Q0 "Which market/region are you selling into, and what language does that audience speak?"  → free text; drives channels, price anchors, competitors, tone
Q1 "What's your input? (all four work — describing it yourself is a fine starting point)"
  - "I'll describe my product + customer in plain English"  → Path D (standalone — first-class)
  - "A $nmt-craft-value-proposition result"   → Path A (richest input if you have it)
  - "A $nmt-product-requirements PRD"          → Path B
  - "A $nmt-market-research result"            → Path C
Q2 "Mode?"
  - "Quick (default — fast, no internet)"
  - "Deep (subagents + web: real review language + competitor firing)"
Q3 (Paths A/B/C) "Path to the result/PRD file?"  → free text; Read it.
Q4 "Which GTM assets do you need?" (multi-select)
  - "Landing copy"  /  "Ad & creative copy"  /  "GTM / growth-communication plan"  /  "All"
Q5 "Output format?" (PRODUCER-CONTRACT.md §2)
  - "Markdown (default — faster; opens anywhere)"
  - "HTML (a bit slower; easier to read — collapsible sections + working in-page navigation; all source and drill-down links stay clickable)"
Q6 "Where to save the result?" (PRODUCER-CONTRACT.md §5)
  - default `Skills-Results/{project}/craft-go-to-market/…`  /  or give a folder path to match your repo (e.g., `docs/research/`). One file per run regardless of location (Rule 4).
```

### Normalize the input (held in context)
Extract (and only ask the user for what's genuinely missing):
- **Market / region + the audience's language** — the answer to Q0. Everything else on this list is read *through* it: local competitors, local channels, local price anchors, local proof.
- **Target segment** + causal criteria (behaviour/characteristic, not demographics). A segment is Core Jobs + success criteria + their priority order — if what you were handed is a purchase channel or an industry, say so and ask which Jobs actually differ.
- **Big Job(s)** + their success criteria (the motivation surface — where communication lands). Personal Big Job for B2B.
- **Core Jobs** + dominant success criteria (direction + level). **Class 1 or Class 2?** (is the Core Job familiar to this segment? — sets whether copy leads on Big Job or Core Job, `behaviour-change.md §10`).
- **The Aha Moment** (the moment the product clearly beats what the customer expected — for the "give a taste on the landing" block and the activation/retention angle).
- **Competitive set** — direct (Core Job), indirect (Big Job), turnkey — with what each closes *poorly* (the wedge, for firing).
- **Current-Solution Problems & specific fears** (for fear reduction + competitor firing).
- **Proof** — cases, guarantees, logos, comparable results (with source links — Rule 2).
- **Validation status** — is the value proven by sales/usage, or still a hypothesis? (Gates whether this is "scale the copy" or "demand-test the copy.")

Path D takes your plain-English description and does the methodology shaping for you internally — don't make the user write anything in formal Job grammar. Collect plainly (who it's for · what they get · what they use today and why it falls short · any proof you have), then internally validate against the invariants (split any task that bundles two verbs, turn demographics into real behavior, turn adjective "value" into measurable bars) before writing. Since this run leans on your description rather than a validated upstream artifact, note that at the top of the result — not as a warning that you shouldn't be here, just so you know what to test first.

### User materials, claims ledger, hand-off debt, direction confirmation (all paths)

- **Materials.** Ask once: *"Any files or folders with material I should use — a Notion export (markdown), past research, interview notes, existing copy, your current site?"* Read what's given; tag everything taken from it **[user data]** in-context. Existing copy is input to rewrite, not copy to preserve — confirm before reusing any of it verbatim.
- **Files already sitting in the working folder — list them and ask before opening any.** Glance at the working directory for things that look like product context: a README or product docs, existing landing copy, survey exports, review dumps, analytics CSVs, sales-call notes, a pricing page. If any exist, name them and ask permission before reading a single one: *"I see these files that might help: {list}. May I read them? This context is processed only by your agent locally — it is not sent anywhere."* Read only the ones the user says yes to; never open files on your own initiative.
- **Input-as-hypothesis gate (`PRODUCER-CONTRACT.md §3`).** Treat **every** input — the upstream value-prop / PRD / research artifact, the deck, the landing, the user's free-text claims, "our customers say X" — as a **hypothesis, never as established fact**. A landing page is the team's belief about value, not proof customers want it. **Actively hunt the risks inside it** (don't just record): for each load-bearing input ask — is this customer-validated, or the team's belief about the customer? Does the stated Job / segment look like the customer's real Job, or the team's projection of it (the most expensive error)? Any internal contradictions, or guesses dressed as data? Hold the findings in context — they become the **"What you told me — and the risks I see in it"** block in Layer 2 (see the Layer-2 template), with the single worst one surfaced in Layer 1. **The GTM copy is the most public artifact in the chain: writing confident landing/ad copy on an unvalidated value claim manufactures a Problem at scale.** No copy claim may rest on an unvalidated input without being flagged — connect each such claim to the existing `[VERIFY — source]` / validation-flag mechanism.
- **User-claims ledger.** Tag the strong factual claims in the user's input (competitor facts, "our customers say…", channel beliefs) as **data / observation / hunch**. Copy claims built on an unverified hunch are flagged: a concrete number or comparison in customer-facing copy must trace to data, or it ships as a to-verify placeholder — never as an invented fact.
- **Hand-off debt — ask what's since been checked (`PRODUCER-CONTRACT.md §4c`).** When consuming an upstream artifact (Paths A/B/C), **ask the user what from the prior artifact's validation debt has since been validated in the field** — e.g., *"the value prop you're handing me lists assumptions still to test; which of those have you checked since (sales, interviews, a fake door)?"* Re-tag anything still unvalidated and carry it forward: **if the value proposition was never validated, the landing copy inherits that debt — say so in the validation flag.** Debt travels down the chain; it is not silently dropped.
- **Direction confirmation.** Before S1, play the understanding back in one short block — *"Here's what I understood: {segment, the value we're communicating, validation status + what's still unvalidated from the hand-off, which assets you need}"* — and confirm via one `request_user_input` (Confirm / Correct).
