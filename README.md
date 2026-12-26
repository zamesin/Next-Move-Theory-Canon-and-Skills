# Next Move Theory Canon & Skills

**Next Move Theory is a methodology with a step-by-step algorithm for every product decision: it lays out every tactical and strategic move open to you and helps you choose the best, with the odds on your side.**

> **Advanced JTBD — v3.4 · stable.** The proven foundation.
> **Next Move Theory — v0.6 · in active development** — integrating AJTBD with Riskiest Assumption Test, ABCDX Segmentation, Theory of Constraints, and Unit Economics into one operational system. Forming in the open — track it to 1.0. ([changelog](https://nextmovetheory.com/changelog))

This repository holds the open canon (the methodology, written as theses) and a set of Claude Code and Codex skills that run it. It's written for the people who decide *what to build*: founders, indie hackers, product managers, and product marketers. The methodology and the skills are by Ivan Zamesin ([X](https://x.com/zamesin) · [LinkedIn](https://www.linkedin.com/in/ivan-zamesin/)).

---

## Where to start

1. **Install it** — run the install command from [Install into your project ▸](#install-into-your-project). The macOS / Linux one-liner, the `git clone` route, and the Windows PowerShell installer are all there.

2. **Then run `/nmt-chat`** (Claude Code) or `$nmt-chat` (Codex). **Start with `/nmt-chat` — it routes you to the right skill.** It's the human front door to the whole methodology: **paste whatever you have** — a half-formed idea, messy notes, a chat thread, a doc — and it pulls out the context, separates what you *know* from what you're *assuming*, and gives you the next concrete move. No methodologically-perfect brief required.

Where each starting point leads (Claude Code: `/name` · Codex: `$name`):

```
new idea            ->  /nmt-chat  ->  /nmt-market-research
                    ->  /nmt-craft-value-proposition
                    ->  /nmt-product-requirements
                    ->  /nmt-craft-go-to-market
live product        ->  /nmt-diagnose
interviews on disk  ->  /nmt-analyze-interviews
update everything   ->  /nmt-update
```

Jump in wherever you already are — each skill takes what you hand it, or routes you back to the step it needs first.

---

## There is an algorithm

**There is an algorithm for making any product decision.**

Next Move Theory is the algorithm behind every product call: how to find product-market fit, scale, position, grow conversion, improve retention. It works at every level, from this sprint's tactics to the company's strategy. There is one for each of the questions that decide a product's fate:

- How to launch a product and find Product-Market Fit
- How to scale a product
- How to save a dying product, or know when it's time to shut it down
- How to create value
- How to differentiate from competitors
- How to position a product
- How to exit direct competition
- How to create a Disruptive Innovation
- How to grow conversion
- How to raise average order value
- How to improve retention
- How to build an acquisition channel

**It lays out every move open to you.** Most decisions feel like a coin flip because you only see the one option you'd already fixed on. Next Move Theory lays out every tactical and strategic move actually open to you, including the ones you'd have missed.

**It helps you choose the best.** Scores give you comfort, not direction — you can rank a feature 1,200 and still be wrong. Next Move Theory weighs each move by how much it shifts your goal and points you to the best, with the reason why.

**More of your bets land.** That's the whole point. Hundreds of companies run on Next Move Theory, and across [dozens of documented cases](http://nextmovetheory.com/cases?utm_source=canon&utm_medium=github) the metrics moved significantly — conversion, retention, revenue, market share.

This canon is the result of the last eight years of my work. Eight years ago I found Jobs To Be Done, saw how much it could become, and made an unreasonable decision: rebuild it from scratch so it would finally yield an algorithm. It only became that when I got lucky and found the science that explains what value really is and how a person changes behavior. That body of science sits in [`scientific-foundations.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/scientific-foundations.md), and everything else stands on it. On that foundation I rebuilt JTBD into thousands of theses, the core I call Advanced Jobs To Be Done. AJTBD alone still didn't produce the algorithm. To get there I folded in Unit Economics, the Riskiest Assumption Test, ABCDX segmentation, and Goldratt's Theory of Constraints. That integration became Next Move Theory. I've since taught it to more than 13,000 people in my home country, and this public canon is how I give its foundations to the world.

**The main algorithm is here in full. Read it in [`the-algorithm.md`](Next-Move-Theory-Canon/Algorithms/the-algorithm.md).** Reading the steps isn't enough, though. For the algorithm to work for you, you have to understand the foundations it runs on: what a Job is, what value is, how to segment, how to test the riskiest assumption first. That is what the rest of this canon is. These are the foundational theses the algorithm stands on, so it works for you instead of reading like an empty checklist.

The **skills** turn that algorithm into tools: feed in a product idea and get back a *decision*, not a description.

I find this methodology beautiful and powerful, and sharing it with the world is my mission. I hope it brings you real value and lets you see the moves in front of you clearly.

---

## Who this is for

This canon is written for **product builders**. Same algorithm, and here's the win it lands for each:

- **Founders** — *decide what to build, with the odds on your side.* See every tactical and strategic move open to you, find the Job customers will actually pay for, and pick the strategy that wins before you bet the next three months on a hunch.
- **Indie hackers / vibe-coders** — *pick a niche that actually pays.* Writing code was never the problem; choosing what to ship is. Let the methodology pick the Job people pay for, so the next build is the first one with real buyers.
- **Product managers** — *a roadmap that moves the metric, not theater.* Run the logic from the foundations up, find where the metric actually breaks, ship the few moves most likely to shift it, and raise the odds of growth.
- **Senior PMs / VPs / CPOs** — *the operating system your product org runs on.* When every team reasons from the same strong foundations, tactic to strategy, you can stand behind every call and more of your bets pay off.
- **Product marketers / growth** — *positioning that isn't "yet another X."* Find the angle in the customer's real Job, not channel tactics, and the odds it converts climb before you spend a dollar.

If you build, market, or decide the direction of a product, this is for you. You don't have to throw out what you already know. Customer interviews, CJM, ICP, willingness-to-pay, and feature backlogs all still work. They just get grounded in the right unit of analysis and tied to real business decisions instead of floating free. Expect the rewire to take practice. Most people arrive with a feature-first or persona-first model, and the Job-first model takes a few honest attempts before it feels natural.

---

## What's here — and what's coming

**This public canon is the foundation, about 25% of the whole methodology.** What you have here are the foundational theses of Advanced Jobs To Be Done and Next Move Theory: what a Job is, what value is, how segmentation works, behavior change, the Job Graph, and the Riskiest Assumption Test. It also includes the main algorithm itself ([`the-algorithm.md`](Next-Move-Theory-Canon/Algorithms/the-algorithm.md)).

**The rest of the methodology is not coming to this public repo.** It lives in the full version, available through the products and courses at **[nextmovetheory.com](http://nextmovetheory.com/?utm_source=canon&utm_medium=github)**. Beyond the foundations here, the full methodology covers:

- the **product-diagnosis algorithm**;
- the **step-by-step algorithms** for the questions listed at the top — launch and find Product-Market Fit, scale, save a dying product, position, exit competition, grow conversion, raise average order value, improve retention, build an acquisition channel, and the rest;
- the **full 100+ mechanics catalog**;
- **generating product ideas and feature ideas**;
- **goal-setting** — the algorithm for finding a company's real growth points;
- **demand creation and acquisition channels** — how the methodology runs at the delivery stage;
- **branding** — how to build and run a brand on Jobs;
- **process principles** and the algorithms for **rolling the methodology out across a company**;
- **Customer Success and Support** built on Jobs;
- the full **unit-economics integration**, and more.

**Subscribe to the newsletter at [nextmovetheory.com](http://nextmovetheory.com/?utm_source=canon&utm_medium=github)** so you don't miss new free materials, courses, and products as they go live.

---

## The skills

### Progressive disclosure

Use the [Codex index](Skills/codex/NMT-INDEX.md) or [Claude Code index](Skills/claude/NMT-INDEX.md) to choose a skill by outcome. Each entry links to the instructions for one command. The indexes install at `.agents/skills/NMT-INDEX.md` and `.claude/skills/NMT-INDEX.md` respectively.

A named command skips the index. Open its `SKILL.md`, then follow the links for the current step only. For example, a Quick market research run starts with intake and skips the Deep research instructions. A chat answer can recommend a PRD without opening the PRD template. Complete reports still require their applicable canon readings and quality checks.

### Available commands

The `Skills/` directory holds the skills that run the methodology for you — a `claude/` tree for **Claude Code** (invoke with `/nmt-…`) and a `codex/` tree for **OpenAI Codex** (invoke with `$nmt-…`). Each skill reads the canon at runtime, so its output is grounded in *this* methodology, not the generic JTBD an LLM would otherwise reach for. The two trees carry the same methodology; the Codex copy only swaps Claude-specific mechanics (structured questions, parallel sub-agents) for their Codex equivalents.

| Skill | What it does |
|---|---|
| **[`nmt-chat`](Skills/claude/nmt-chat/)** | A conversational **advisor** you can talk to. Ask any product, strategy, segmentation, value, pricing, growth, positioning, B2B, or methodology question and get an answer grounded in the canon, not generic JTBD. It explains concepts, diagnoses your real situation, pressure-tests your hypotheses like a skeptical senior PM, and hands off to the producer skills below when you want a full artifact. |
| **[`nmt-diagnose`](Skills/claude/nmt-diagnose/)** | A chat-first **diagnostic** for live products. Through up to ~15 adaptive questions it challenges the goal you walked in with (climbing your business-Job graph for a higher-leverage move), then surfaces **all** the risks, **all** the growth points, and the risky assumptions hiding inside your current initiatives. It prioritizes the first move and routes you to the skill that executes it. The front door for an existing product the way `nmt-market-research` is for a new idea. |
| **[`nmt-market-research`](Skills/claude/nmt-market-research/)** | Sizes the market and scores segments to answer *"which Jobs of which segment should we compete for first?"* Output: a **GO / NARROW / PIVOT** one-pager, segments scored on a five-factor screen, direct and indirect competitors, an action-first RAT plan, and alternative Big-Job markets to pivot into. |
| **[`nmt-craft-value-proposition`](Skills/claude/nmt-craft-value-proposition/)** | Takes a chosen segment + Jobs and builds the strongest **Value Proposition**: value hypotheses mapped over the Job Graph and the value-creation mechanics, filtered on feasibility, unit-economics, and competitiveness, ranked, with the top RAT cards. Output includes a PRD-ready implementation spec. |
| **[`nmt-product-requirements`](Skills/claude/nmt-product-requirements/)** | Turns the chosen segment + value into a build-ready **PRD** (full functionality + edge cases). First it runs a *"challenge the build"* gate that hunts for a cheaper way to hit the same business goal before specifying the build. |
| **[`nmt-craft-go-to-market`](Skills/claude/nmt-craft-go-to-market/)** | Turns the value proposition into ready-to-publish **go-to-market**: landing-page copy, ad / creative formulas, and an acquisition + growth-communication plan (channels loaded with Consideration Activators, lead magnets, viral loops, retention messaging). |
| **[`nmt-analyze-interviews`](Skills/claude/nmt-analyze-interviews/)** | Takes customer-interview files you already have (transcripts, notes, sales/support calls, survey open-ends) and **extracts the AJTBD structure**: segments by Core Jobs, personas, existing Solutions and Problems, a Consideration Set, and value hypotheses — each with an honest confidence — plus a gap list of what to interview next. The post-fieldwork counterpart to the interview guide. |

**Two front doors.** **`/nmt-chat`** is the conversational front door for advice, explanation, or pressure-testing an idea. **`/nmt-diagnose`** is the front door for a *live product*: it finds your risks and growth points and routes you to the next move. Both answer from the canon and point you to the right producer skill when you need a full artifact. For a brand-new idea, start at `/nmt-market-research`.

**The four producer skills form a pipeline**, each one building on the artifact the one before it produced:

1. **`/nmt-market-research`** → pick the segment and the Core Jobs to compete for (with the GO / NARROW / PIVOT verdict and the riskiest assumptions to test).
2. **`/nmt-craft-value-proposition`** → feed it the nmt-market-research result; get the value proposition plus a PRD-ready implementation spec.
3. From the value proposition, branch to either (or both):
   - **`/nmt-product-requirements`** → the build-ready PRD, *what to build*. It consumes the segment from step 1 and the value from step 2.
   - **`/nmt-craft-go-to-market`** → the landing page, ads, and growth plan, *how to sell it*. Works best from the value proposition; also accepts the PRD or the nmt-market-research result.

You can also jump in mid-pipeline if you already know your segment and Jobs. Each skill takes what you hand it, or routes you back to the step it needs first.

All seven are **user-invocable** — in Claude Code as `/nmt-chat`, `/nmt-diagnose`, `/nmt-market-research`, `/nmt-craft-value-proposition`, `/nmt-product-requirements`, `/nmt-craft-go-to-market`, `/nmt-analyze-interviews`; in Codex as the same names with a `$` (`$nmt-diagnose`, …), or pick them from `/skills`. An eighth, **`/nmt-update`**, is the updater — it pulls the latest canon + skills from this repo (see [Updates & telemetry ▸](#updates--telemetry)). The shared `nmt-` prefix keeps the whole family together in the picker. The four producers each have a fast **Quick** mode (no internet) and a deeper **Deep** mode (web research; parallel sub-agents on Claude Code, sequential on Codex). `/nmt-chat` and `/nmt-diagnose` are conversational (no file unless you ask).

> The skills produce **hypotheses, not conclusions.** Every number is an LLM-generated estimate with a verification path attached. Validate before any decision with expensive consequences. That's the RAT discipline the methodology is built on.

### Install into your project

This fork adds progressive disclosure to [Ivan Zamesin’s original project](https://github.com/zamesin/Next-Move-Theory-Canon-and-Skills). The commands below and `nmt-update` use the `main` branch of **SergeySdv/Next-Move-Theory-Canon-and-Skills** so that updates retain this layout.

Install the canon + skills **into the root of your existing project** (the folder you run your agent from) with **one command**:

**macOS / Linux:**

```bash
curl -fsSL https://raw.githubusercontent.com/SergeySdv/Next-Move-Theory-Canon-and-Skills/main/install.sh | bash
```

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/SergeySdv/Next-Move-Theory-Canon-and-Skills/main/install.ps1 | iex
```

Or clone the repo first and run the installer from the clone:

```powershell
git clone https://github.com/SergeySdv/Next-Move-Theory-Canon-and-Skills
powershell -ExecutionPolicy Bypass -File Next-Move-Theory-Canon-and-Skills\install.ps1 -Target .
```

That's the whole install: clone + setup in one step, so there's nothing to "run next." It lays everything into your project root. After install that root looks like:

```
your-project/
├── .claude/skills/<skill>/        # skills for Claude Code — invoke with /nmt-…
├── .agents/skills/<skill>/        # skills for Codex        — invoke with $nmt-…
├── Next-Move-Theory-Canon/        # the canon — keep this exact name (skills read it by this path)
├── AGENTS.md                      # your existing file — rules injected between markers
├── CLAUDE.md                      # your existing file — rules injected between markers
└── NextMoveTheory-README.md       # this README, renamed, for reference
```

**Already ran `git clone` and got a nested `Next-Move-Theory-Canon-and-Skills/` folder?** That's just the raw repo, not an install. Fix it in one step. From inside that folder run:

```bash
bash install.sh            # installs into the PARENT dir (your project root)
# or: bash install.sh --target /path/to/your/project
```

Then invoke a skill — `/nmt-…` in Claude Code, `$nmt-…` in Codex:

```
/nmt-diagnose            # Claude Code — what should I do next with my product?
$nmt-diagnose            # Codex — same skill
/nmt-market-research a tool that drafts SOC 2 evidence for early-stage SaaS
```

**Updating later:** run **`/nmt-update`** (Codex: `$nmt-update`), or re-run the install command. It's **idempotent**: the canon and skills are replaced, the rules between `<!-- Next-Move-Theory-Rules:start -->` … `<!-- Next-Move-Theory-Rules:end -->` are refreshed in place, and your own text outside the markers is untouched. See [Updates & telemetry ▸](#updates--telemetry).

> **Note for AI agents:** if a user asks you to "install this repo," do **not** stop at `git clone`. That leaves the skills in a nested `Skills/` folder where no agent will find them. Run the one-command installer (`bash install.sh` on macOS/Linux, `install.ps1` on Windows). The skills must end up in `.claude/skills/` (Claude Code) and `.agents/skills/` (Codex) at the project root, never in a top-level `Skills/` folder.

<details>
<summary><b>What the installer does (manual equivalent)</b></summary>

The installer enforces these rules: everything lands in the **project root**; `.claude`/`.agents`/canon are never nested inside one another; the **Claude** skills go inside `.claude/skills/` and the **Codex** skills inside `.agents/skills/` (never a standalone top-level `Skills/`); the canon folder keeps the exact name `Next-Move-Theory-Canon` (skills read it by that relative path); the rules are injected **between markers** into your existing `CLAUDE.md`/`AGENTS.md` (not a separate file, not overwriting your content); the README is copied in renamed; and re-running is idempotent. The equivalent by hand:

```bash
SRC=$(mktemp -d) && git clone --depth 1 https://github.com/SergeySdv/Next-Move-Theory-Canon-and-Skills.git "$SRC"
rm -rf ./Next-Move-Theory-Canon && cp -r "$SRC/Next-Move-Theory-Canon" ./Next-Move-Theory-Canon
mkdir -p .claude/skills .agents/skills
cp -r "$SRC"/Skills/claude/. .claude/skills/   # Claude Code copy
cp -r "$SRC"/Skills/codex/.  .agents/skills/   # Codex copy
cp "$SRC/README.md" ./NextMoveTheory-README.md
# then inject the short rules block (the installer carries it inline) between the
# markers in ./CLAUDE.md and ./AGENTS.md
rm -rf "$SRC"
```
</details>

---

## Updates & telemetry

**At the end of a run, each skill checks whether a newer version is published.** The check is best-effort: it takes at most two seconds, and if it fails or times out the skill simply moves on.

**The request sends ONLY the skill name and the installed version.** Nothing else is collected — no project content, no file names, no prompts, no answers, no personal data. Nothing you or a skill wrote ever leaves your machine.

**The purpose is to improve the skills** — to see which of them people actually run and how many are on an old version, so effort goes where it's used.

**Updates download from [this fork](https://github.com/SergeySdv/Next-Move-Theory-Canon-and-Skills).** The optional version notice tracks upstream releases. A newer release may appear there before it reaches this fork. The updater reads this fork’s changelog before reinstalling.

**How to disable it.** Any one of these turns the check off completely:

- add a line `update-check: off` to a file named `.nmt-config` in your project root;
- set the environment variable `DO_NOT_TRACK=1`;
- set the environment variable `NMT_NO_UPDATE_CHECK=1`.

**How to update.** Run **`/nmt-update`** (Codex: `$nmt-update`). It reads the latest published version from this repo's changelog, then re-runs the installer from GitHub — refreshing the canon, the skills, the marked rules block, and the README in place, and leaving your own files untouched. Re-running the install command by hand does exactly the same thing.

---

## Make your AI agent methodology-aware

In a checkout, [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md) point to the appropriate skill index. The [methodology primer and canon map](Skills/PRIMER.md) is available separately for work outside a skill.

The installer puts a short pointer to the matching **installed** index and canon between `<!-- Next-Move-Theory-Rules:start -->` and `<!-- Next-Move-Theory-Rules:end -->`. Reinstalling refreshes that block and keeps your surrounding project rules.

---

## How to read the canon

> **Prefer a nicer reading experience?** The same canon is available in a cleaner, more readable form on the site — [read it at nextmovetheory.com/library/canon](https://nextmovetheory.com/library/canon?utm_source=canon&utm_medium=github).

The canon lives in [`Next-Move-Theory-Canon/`](Next-Move-Theory-Canon/), around two dozen interlinked files. You don't have to read them in order. If you want the fastest path to understanding, read these four key-theses files first, in order:

1. **[`Next-Move-Theory/nmt-key-theses.md`](Next-Move-Theory-Canon/Next-Move-Theory/nmt-key-theses.md)** — the integrative root: what the whole framework is and how its pillars (AJTBD, Unit Economics, RAT, ABCDX) plus Theory of Constraints — with OKR (Objectives & Key Results) as a supporting methodology — fit into one system. *Start here for the big picture.*
2. **[`Advanced-Jobs-To-Be-Done/ajtbd-key-theses.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/ajtbd-key-theses.md)** — the substrate the rest stands on: Jobs, the Job Graph, value and the Aha Moment, segmentation. The core you'll use most.
3. **[`Riskiest-Assumption-Test/rat-key-theses.md`](Next-Move-Theory-Canon/Riskiest-Assumption-Test/rat-key-theses.md)** — before you build: list the assumptions the idea rests on, rank them by how lethal they are if wrong, and buy the cheapest evidence against the deadliest first.
4. **[`ABCDX-Segmentation/abcdx-segmentation-key-theses.md`](Next-Move-Theory-Canon/ABCDX-Segmentation/abcdx-segmentation-key-theses.md)** — the theory turned into a concrete operating move on a real customer base: focus the high-margin A/B, fire C/D, and read X as the signal of where to grow next.

Then read the rest in whichever cluster matches your problem.

### Advanced Jobs To Be Done — Foundations

| File | What it teaches |
|---|---|
| [`Advanced-Jobs-To-Be-Done/ajtbd-key-theses.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/ajtbd-key-theses.md) | The foundational theses — the methodology in one document. The map to everything else. |
| [`Advanced-Jobs-To-Be-Done/scientific-foundations.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/scientific-foundations.md) | The brain as an energy-budget investor; why needs fail as a unit and Jobs succeed. |
| [`Advanced-Jobs-To-Be-Done/job-structure.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/job-structure.md) | The eight elements that fully specify a single Job, element by element, with interview questions. |

### The Job Graph — where strategy lives

| File | What it teaches |
|---|---|
| [`Advanced-Jobs-To-Be-Done/job-graph.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/job-graph.md) | The hierarchy of Jobs around your product; the four levels, defined *relative to your product's reach*. |
| [`Advanced-Jobs-To-Be-Done/job-types-and-properties.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/job-types-and-properties.md) | The taxonomy of Jobs — Regular, Orientation, Tax, Fake, Emotional, Viral — as a diagnostic instrument. |
| [`Advanced-Jobs-To-Be-Done/critical-chain.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/critical-chain.md) | The Job Graph projected onto time — the lived path a team actually ships, where the Aha Moment fires. |

### Creating value

| File | What it teaches |
|---|---|
| [`Advanced-Jobs-To-Be-Done/value-creation.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/value-creation.md) | The deep canon on value: energy efficiency, success criteria as the specification of value, the Aha Moment. |
| [`Advanced-Jobs-To-Be-Done/value-creation-mechanics.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/value-creation-mechanics.md) | The foundational catalog of value-creation mechanics — kill a Job, take a Job off the customer, climb a level. |
| [`Advanced-Jobs-To-Be-Done/behaviour-change.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/behaviour-change.md) | Why switching is swapping one Job Graph for another; a Solution as a *label* for the sub-graph it installs. |
| [`Advanced-Jobs-To-Be-Done/customers-attention-management.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/customers-attention-management.md) | Attention as the metabolic resource every value-creation mechanism routes through. |

### Reaching and converting customers

| File | What it teaches |
|---|---|
| [`Advanced-Jobs-To-Be-Done/consideration-activators.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/consideration-activators.md) | The five Consideration Activators — what you load into the customer's head to move their choice your way. |
| [`Advanced-Jobs-To-Be-Done/barrier-removal.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/barrier-removal.md) | Removing the objective barriers that make a better Job Graph non-executable for a segment. |
| [`Advanced-Jobs-To-Be-Done/communication.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/communication.md) | Communication in the language of Jobs — the value-proposition formula and the landing-page structure. |

### Choosing where to compete

| File | What it teaches |
|---|---|
| [`Advanced-Jobs-To-Be-Done/segmentation.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/segmentation.md) | Segmentation by Job Graph similarity, not demographics — the most expensive cut to get wrong. |
| [`ABCDX-Segmentation/abcdx-segmentation-key-theses.md`](Next-Move-Theory-Canon/ABCDX-Segmentation/abcdx-segmentation-key-theses.md) | ABCDX — splitting your paying base by margin × satisfaction; refocus on A/B, fire C/D, read X as a signal. |
| [`Riskiest-Assumption-Test/rat-key-theses.md`](Next-Move-Theory-Canon/Riskiest-Assumption-Test/rat-key-theses.md) | RAT — list the assumptions an idea rests on, rank them by lethality, and buy the cheapest evidence first. |

### Next Move Theory — the meta-framework above AJTBD

| File | What it teaches |
|---|---|
| [`Next-Move-Theory/nmt-key-theses.md`](Next-Move-Theory-Canon/Next-Move-Theory/nmt-key-theses.md) | The integrative root — how AJTBD, Unit Economics, RAT, ABCDX, and Theory of Constraints combine into one system, with OKR as a supporting methodology. *The product is a single organism.* |
| [`Next-Move-Theory/focus-as-company-attention-management.md`](Next-Move-Theory-Canon/Next-Move-Theory/focus-as-company-attention-management.md) | Focus as pointing the whole company's attention at specific Core Jobs of one segment; the Innovator's Dilemma as focus that ossified. |
| [`Next-Move-Theory/subtraction.md`](Next-Move-Theory-Canon/Next-Move-Theory/subtraction.md) | Subtraction as the meta-operator across all four pillars — removing Jobs, unprofitable units, risky assumptions, and C/D customers. |

### Practice, B2B, and the operating loop

| File | What it teaches |
|---|---|
| [`HowTos/basic-ajtbd-interview-guide-and-principles.md`](Next-Move-Theory-Canon/HowTos/basic-ajtbd-interview-guide-and-principles.md) | The practical interview guide — principles and a question bank that reconstruct Jobs, criteria, Aha Moments, and Barriers from what a customer actually did. |
| [`Advanced-Jobs-To-Be-Done/b2b.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/b2b.md) | The B2B deal as a Job Graph across roles — and why personal Jobs usually outweigh business Jobs. |
| [`Algorithms/the-algorithm.md`](Next-Move-Theory-Canon/Algorithms/the-algorithm.md) | How the pieces combine into a single cyclical algorithm — and the anti-patterns that kill products. |

> The public canon covers the most foundational theses and mechanics. The full methodology — the product-diagnosis algorithm, the 100+-mechanic catalog, the full unit-economics integration, and more — lives in the products and courses at nextmovetheory.com. **For new theses and book chapters as they're published, subscribe at [nextmovetheory.com](http://nextmovetheory.com/?utm_source=canon&utm_medium=github)** — home to the canon, the books, and the newsletter.

---

## What's inside

```
Next-Move-Theory-Canon-and-Skills/
├── Next-Move-Theory-Canon/             # the methodology, written as theses
│   ├── Advanced-Jobs-To-Be-Done/       #   the Jobs framework — start with ajtbd-key-theses.md
│   ├── ABCDX-Segmentation/             #   segmenting a paying base by margin × satisfaction
│   ├── Riskiest-Assumption-Test/       #   validating ideas before you build them
│   ├── Next-Move-Theory/               #   the integrative meta-framework above AJTBD
│   ├── HowTos/                         #   practical guides — start with the interview guide
│   └── Algorithms/                     #   how the pieces combine into one loop
└── Skills/                      # the skills that run the methodology
    ├── claude/                         #   Claude Code copy — invoke with /nmt-…
    │   ├── nmt-market-research/
    │   ├── nmt-craft-value-proposition/
    │   └── nmt-product-requirements/
    └── codex/                          #   Codex copy — invoke with $nmt-…
        └── nmt-…/
```

---

## How this methodology came to be

By 2018 I taught product for a living: customer research, segmentation, interviews. Yet at the root I didn't actually know how products get created. The model I taught was *find the pain, build the painkiller*. But I kept watching satisfied customers with no problem to solve buy anyway, and I had no explanation for it. I was also building my own company against a stronger competitor, with no rule for *choosing* a strategy, only a pile of plausible advice. So I made an unreasonable decision: build the methodology from scratch.

I went deep into Jobs To Be Done and kept its deepest intuition: a person sits in a situation and wants to *transition* into a different state. I left the rest of the machinery behind, because it never told me how to research, segment, choose where to compete, or create value.

It only came together when I got lucky and found the right science. Lisa Feldman Barrett's work led me to allostasis, prediction, and reward prediction error, which is what *value* actually is to a brain managing an energy budget. It also led me to the theories of needs, emotions, habit, identity, and loss aversion that explain how a person changes behavior. That body of science sits in [`scientific-foundations.md`](Next-Move-Theory-Canon/Advanced-Jobs-To-Be-Done/scientific-foundations.md), and everything else stands on it. On top of it I could finally build a real algorithm for creating value, the core I called **Advanced Jobs To Be Done (AJTBD)**.

AJTBD alone still wasn't enough. A few more methodologies turned out to be fundamental. First the **Riskiest Assumption Test**. Every initiative is a stack of risky assumptions, any of which might not hold, so you don't just launch and hope. In a sense the idea is already dead and you simply don't yet know what will kill it. RAT is how you find out cheaply, before you've paid for the build. Then **Unit Economics**. A company can only grow and fund its next bets by competing for the Jobs of segments where it can actually earn a target margin. **Goldratt's Theory of Constraints** taught me to find the single bottleneck that limits the system and fix *that*, instead of improving everything at once. Later I added **goal-setting**, an algorithm for finding a company's real growth points. Together it all became **Next Move Theory**.

Today hundreds of companies in my home country run on this work, with dozens of cases documented at [nextmovetheory.com/cases](http://nextmovetheory.com/cases?utm_source=canon&utm_medium=github). My goal now is to give the methodology to the world, so your product work stops being guesswork and becomes something you genuinely enjoy. The full story, with the scenes, the mistakes, and the moments where the wrong model stopped working, is the subject of my book.

---

## The book — *The Nature of Product*

**[*The Nature of Product*](https://nextmovetheory.com/library/the-nature-of-product?utm_source=canon&utm_medium=github)** is free to read on the site. It's the **first book in a series**, and it covers the foundation, **Advanced Jobs To Be Done (AJTBD)**, rather than the whole of Next Move Theory. The broader framework comes in later books. Where the canon states the methodology as theses, the book tells the *story of how it was discovered*. It's a chain of insights, each one a moment where the wrong model stopped working and a better one had to be built. A recurring skeptic, **Wes**, attacks the ideas with the exact questions real students used.

It's for founders, indie hackers, PMs, marketers, and designers making product decisions on incomplete evidence, and it assumes no prior Jobs To Be Done background. Read it on the couch. The canon and skills are here when you want to get operational.

---

## About the author

**Ivan Zamesin** is the author of Advanced Jobs To Be Done and Next Move Theory. Two independent industry studies ranked him the #1 product expert in his home market.

- **Led image search at his home market's largest tech company.** Took 25% of the market from Google Images, growing share from 55% to 72%.
- **Trained 13,000+ founders and product managers** through the most popular product course in his home market, running since 2017.
- **Founded and sold a startup.** A therapist-matching service: built it, grew it, and exited to a larger marketplace.
- **Product-strategy consulting for market leaders**, built on Jobs and unit economics.

[nextmovetheory.com](http://nextmovetheory.com/?utm_source=canon&utm_medium=github) · [X](https://x.com/zamesin) · [LinkedIn](https://www.linkedin.com/in/ivan-zamesin/) · [ivan@nextmovetheory.com](mailto:ivan@nextmovetheory.com)

---

## Talks & questions

**Want me to speak?** If you'd like me to walk your team, company, or event through the methodology — a talk, a workshop, or a conversation about how it applies to your product — I'd genuinely welcome that. Email me at [ivan@nextmovetheory.com](mailto:ivan@nextmovetheory.com) or reach out on [LinkedIn](https://www.linkedin.com/in/ivan-zamesin/).

Found an error in a thesis or a broken link? Open an issue or a pull request.

## License

The canon and the skills are licensed under [**CC BY-NC-SA 4.0**](https://creativecommons.org/licenses/by-nc-sa/4.0/) (Creative Commons Attribution–NonCommercial–ShareAlike 4.0 International) — see [`LICENSE`](LICENSE). You are free to **share** and **adapt** the material, as long as you:

- **Attribution** — credit Ivan Zamesin and link back to this repository and the license;
- **NonCommercial** — don't use the material for commercial purposes;
- **ShareAlike** — license your adaptations under the same terms.

**Can I use this inside my company — even a for-profit one?** Yes. The license — and copyright generally — covers the *material* (the canon text, the skills code), not the *ideas* in it. Methods, processes, and principles aren't copyrightable, so *applying* the methodology is not a use the license governs at all. Read it, run the skills on your own product, segment your customers, build your metrics, and make product decisions on it — at any company, commercial or not. The NonCommercial term restricts only what you do with the **material itself**: reselling copies, bundling the text into a paid product or course, or putting it behind your own paywall. Attribution and ShareAlike kick in only when you **share or adapt the material** — not when you put what you learned to work. (This is the common-sense reading of the license, not legal advice; for high-stakes decisions, check with a lawyer.)

---

*A note on the writing. I built this methodology over eight years in my own language, where it grew into thousands of theses. To bring it into English, I used Claude to render those theses as the text you're reading. The thinking is entirely mine, worked out over years of practice and teaching; the AI handled the English wording, not the ideas behind it.*

*Built by Ivan Zamesin. [nextmovetheory.com](http://nextmovetheory.com/?utm_source=canon&utm_medium=github) · [X](https://x.com/zamesin) · [LinkedIn](https://www.linkedin.com/in/ivan-zamesin/) · [ivan@nextmovetheory.com](mailto:ivan@nextmovetheory.com). The canon is a living document; it grows as new theses are validated in practice.*
