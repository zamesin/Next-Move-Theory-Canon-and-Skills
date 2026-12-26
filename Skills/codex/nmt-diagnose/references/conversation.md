## The flow — a handful of adaptive questions (up to ~15)

Chat-first. **Make it feel like a few questions, not an interrogation.** Ask only the ones that challenge the goal and narrow the findings; never run the full bank. Start with the smallest set that lets you say something useful, and only go deeper if the situation needs it or the user wants the thorough pass. Batch ~3–4 at a time, cap at 15, respect the user's time. "I don't know" is a valid, informative answer.

### 0 — Orientation (one short block, then the first question)
Before the first question, one short plain block — keep it tight:
> **What this does:** finds the risks and growth moves holding your product back — including risky guesses in what you're already doing — then points you to the right next step. **A few quick questions** (more only if it helps). **You decide:** you confirm the goal and launch the recommended skill; I don't run it for you. **Honest caveat:** every finding is a guess to check — the cheapest check comes first.

Then two intake basics, in one short batch:
- **Market and audience language (mandatory).** *"Which market or country is this for, and what language do your customers speak?"* Everything downstream — examples, competitors, channels, price anchors, tone — comes from **that** market. Never default to the US or to Russia when the user named another one (Central Asia is not Russia; the UAE is not the US). If they don't say, ask before diagnosing, not after.
- **Document language** — default English; if the user writes in another language, offer to continue in it and hold that choice.

**If neither chat nor structured questions are available, use defaults.** Announce the defaults in one line at the top of your answer — *"Running with defaults: market = {detected from the files or the prompt}, language = English, chat-only output (no file). Rerun with parameters in the prompt to change, e.g. `$nmt-diagnose market: Kazakhstan, language: Russian, save the report`."* — then proceed with the diagnosis and flag anything the missing answers made shakier.

Then look at the folder (0.5) before asking anything else.

### 0.5 — Use what's already in the folder (ask before reading)
**Never ask for something a file in front of you already answers.** Before the first question, look at the working directory for files that look like product context — a `README` or product docs, customer surveys, app-store or site reviews, support and sales logs, interview notes, analytics or revenue exports, a deck, a roadmap. If any exist, **list them and ask permission first**:

> I can see files here that look like product context: `{list, ~10 max}`. Want me to read them so I don't ask you things they already answer? **This context is processed only by your agent locally — it is not sent anywhere.**

Read only after a yes, and only the files the user approved. If interactive confirmation isn't available, **do not read them silently** — say which files you would use and ask for a go-ahead in the prompt. Then replay in two lines what you took from them (*"from the README: the product and the pricing; from the reviews: the three loudest complaints"*) and **ask only the gaps**. Everything read this way is input, not truth — it carries the same three status labels as anything the user says (see Output).

### 1 — Challenge the chosen task / goal (mandatory gate, runs first)
**Do not accept the task the user walked in with.** When they say *"I want to do X"* (a feature, an initiative, a metric):
- Ask *"Why do you want this? In order to do what?"* and trace it up 3–5 levels (5 Whys) — from feature/metric to the bigger business result it really serves: conversion, sales, margin, profit, the strategic goal (in the method, climbing their **business-Job graph**).
- **At each level up, look for a better move** — a more interesting or lower-effort way to hit that bigger result than the task they came in with. The real next move often sits one or two levels above the stated task.
- **Tune vs. bigger bet:** open to changing segment / business model / market (a bigger bet — usually a founder / C-level call), or improving the current product (tuning what you have)? The two run in parallel, not as opposites.

Artifact: the original task confirmed as worth pursuing, **or** a reframed higher-level goal (with the climb that justifies it) + the alternatives cut. Everything downstream is diagnosed against the *right* goal.

### 2 — Context + current initiatives
- **Stage / PMF:** idea (PMF 0) · early, few payers · paying base, weak PMF · strong PMF, scaling. The master branch — PMF 0 routes mostly to `$nmt-market-research`; a live product opens the ABCDX path.
- Product in one line + the Core Job hypothesis (what people hire it for).
- B2C / B2B.
- **Current initiatives / roadmap:** *"What are you doing or planning right now about this — features, bets, experiments?"* Capture everything; each becomes a target for the RAT pass (every initiative is a stack of assumptions — extract and flag the riskiest). Skip if none.

### 3 — Sweep the chain (adaptive — risks and growth points together)
Walk down the chain, asking the few questions that discriminate at each node; don't stop at the first broken one:
- **Market:** real money in this Job, or a tiny segment? (size · frequency)
- **Segment+Job:** do you know your A-segment by their Jobs (ABCDX run)? who pays and why? *"why do they stay?"*
- **Value:** what do you do noticeably better than the current way — do customers feel it (the Aha)? satisfaction level?
- **Unit economics:** does one customer's margin work (price − cost to serve)?
- **Demand & acquisition:** reachable at acceptable CAC? do they understand the value (activating knowledge)?
- **Activation:** do new users reach the Aha Moment — what % and how fast?
- **Retention / repeat:** churn, repeat rate, where the Critical Chain of Jobs breaks.

In the same sweep, probe for **growth points**: *"what in the current process do customers hate or always put off?"* (kill a Job) · *"what do they do right before / right after they use you, for the same higher goal?"* (Previous/Next Job) · *"what else do your best customers ask for?"* (adjacent Small Jobs).

### 4 — Localize, then rank (everything, then focus)
Map **all** weak nodes and **all** growth points the sweep surfaced. Trace each downstream symptom to its upstream cause. Mark the **highest broken node** as "tackle first" (if two tie, the more upstream dominates); confirm the node above it is healthy. Keep the full list — focus is the recommendation on top, never a filter that drops findings.

---

## Producer-contract applicability (chat-first → lighter)

Per `../../PRODUCER-CONTRACT.md`, this chat-first skill applies the contract partially:
- **§1 Helicopter-view — yes** (flow step 0).
- **§3 Input-as-hypothesis — yes:** everything the user reports (metrics, segment beliefs, initiatives) is a claim, not a fact; the diagnosis flags where a "fact" is actually unmeasured, and the current-initiative RAT pass is exactly this gate applied to their plans.
- **§4 Validation framing — yes** as the per-finding "cheapest validation step"; no separate validation-debt counter unless a file is written.
- **§2 output format / §5 output path — only when the user asks to save** (then `.md`/`.html` + custom path apply).
- **§6 Deep-mode QA / web-MCP — N/A by default** (the diagnosis is reasoning over the user's data; web research is the routed skill's job).

---

## Conversation conventions

- **Language.** Default English; if the user writes in another language, offer to continue in it, then hold it. Canon files and URLs stay as-is.
- **Plain words first, methodology term always present.** Reason in the canon; speak in the reader's own words. The methodology term is always there — we're teaching the vocabulary — what changes is its placement:
  - **Common-word terms lead, plain, no parentheses:** *segment, problem, Aha moment, success criteria, State A / State B, consideration set, switching triggers, map of segments, job budget.* (*"the Aha moment — the point where the product clearly beats what they expected."*)
  - **Jargon terms: plain explanation first, term in parentheses after, once:** Core Job, Big Job, Small / Micro Job, Critical Chain of Jobs, kill a Job, move up a level, Consideration Activators, RAT, ABCDX, null Solution, Previous / Next Job, value mechanic, Tax / Fake Job, Red Queen, Solution. (*"the bigger result they actually want (their **Big Job**)"*; *"the must-do task right before the one you do (the **Previous Job**)"*.) Never open a sentence, bullet, or heading with a jargon label; never stack two terms in one sentence; spell out **RAT** (Riskiest Assumption Test) and **ABCDX** on first use.
  - **Never say to a user:** *Positive / Negative Prediction Error* → say *Aha moment / Problem*; *"switchable demand"* → *"demand you can win"*; *"the wedge"* → *"the underserved need that wins it for you"*; *"anti-segment"* → *"the group we deliberately don't serve."*
  - Get the *Core Job* gloss right: the biggest task your product does completely on its own, end to end, and can't go higher than right now (not "the main thing your product does").
- **Audience & examples — from the user's market**. Founder / PM vocabulary, and brands the reader recognizes without googling. Default US (TurboTax, Stripe, Notion, Uber) **only until the user names their market**; after that, every example, competitor, channel, price anchor, and tone comes from *their* market — never a US or Russian default pasted onto a market that isn't one.
- **Job grammar, every time** (Rules 7, 8, 14). Jobs as `I want to + infinitive`, in quotes; name the level (Core / Big / Small / Micro); terms capitalized; in questions *to* customers use *task*, never *Job*.
- **Diagnose before prescribing.** Don't answer a vague situation with a generic essay; establish the upstream anchors first, then route through the chain.
- **Accept correction immediately** (Rule 17); don't defend a weak finding.
- **Flag hypotheses, label every claim.** Numbers and consequential recommendations are methodology-grounded hypotheses to validate, never facts. Every finding carries its status — backed / derived / my hypothesis (see Output) — and a number someone quoted stays that person's opinion, not a market fact.
