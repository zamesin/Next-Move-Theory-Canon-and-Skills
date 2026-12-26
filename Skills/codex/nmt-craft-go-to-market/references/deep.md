## Deep mode (subagents + web)

Same S0 with the human; S1 parallelized and grounded on real customer language. Agents: Codex's available execution (parallel subagents if your build supports them, otherwise sequentially in one context). Each reads **only its canon slice** (per "Methodology — source of truth": the eager core plus the staged files its part needs), **returns its result in its final message — no files**, links sources, and keeps canon citations out of the copy. The orchestrator holds all returns in context and writes the single output file.

```
Wave 0 (background from start):
  [REVIEWS] Review-language mining — fetch reviews of the competitors/alternatives (G2, Reddit, Product Hunt,
            Trustpilot, Capterra, App Store — plus the review sites, marketplaces and forums used in the market
            named at intake, in that market's language). Extract the words customers actually use, their specific
            Problems with the current Solution, and 5–10 quotable lines per competitor WITH source URLs.
            COUNT EVERYTHING: each Problem or missing criterion reports how many distinct reviews said it, with links
            ("11 of 34 reviews: [links]"). Anything exactly ONE source said goes in a separate "Single signals —
            verify before acting" list and may never be used as the segment's main pain or as an ad angle's premise.
            → returns the review language in-message.
            Must meet the evidence floor (a real minimum of distinct sources, or report why fewer); use the web-MCP fallback when the built-in fetch is blocked (see "Deep-mode QA" below).
Wave 1 (parallel, consume the reviews return):
  [LAND]    Landing-copy writer → returns Part 1 in-message
  [ADS]     Ad/creative writer → returns Part 2 in-message
  [GTM]     Channel + growth-comms → returns Part 3 in-message
Wave 2: [CRITIC] adversarial self-critic (the full criteria incl. the layer + citation-fencing checks; fix_instructions; ≤2 rounds, then escalate)
Orchestrator: hold all returns in context; assemble Layer 3 (the full pack) from the part returns; strip any inline canon citations the writers left in the copy and fold them into the per-part `▸ methodology trace` lines; then compute Layer 2, then Layer 1, LAST, wiring drill-down links to the Layer-3 anchors; write the single file (top disclaimers once → glossary link → Layer 1 → Layer 2 → Layer 3); apply critic fixes; chat summary.
```

Each writer agent reads only its canon slice (Landing → core + customers-attention-management + barrier-removal; Ads → core; GTM → core + behaviour-change + job-types-and-properties + critical-chain + b2b-if-B2B + value-creation) and returns its part with **no inline canon citations in the copy** — it holds the canon references in its reasoning, and the orchestrator fences them into the methodology-trace lines.

Web caps: review mining ≤12 fetches / ~10 min. Source links mandatory (Rule 2); never invent sources, figures, or fake reviews.

### Deep-mode QA — evidence floor + self-critic loop + web-MCP fallback (`PRODUCER-CONTRACT.md §6`)

- **Evidence floor (not just a ceiling).** The cap is a ceiling; treat the lower bound as a **floor**. The review-mining leg may not return "done" until it has either pulled a real minimum of distinct sources (a spread across competitors/alternatives, with quotable lines + source URLs) **or** explicitly reported *why* fewer were possible (blocked, none exist). "Did two queries and stopped" is a failure state, not a completion — the customer's actual words are the whole point of Deep mode, and thin mining produces generic copy.
- **Self-critic loop per leg.** After a research/writer leg returns, run a short critic pass asking: *enough distinct review sources? is each customer-language claim actually traceable to a fetched source (not invented)? any methodology error (Big-Job-as-segment, features-before-criteria, adjectives that fail "as in?", a Big Job promised the product only partially performs)? gaps left?* If it fails, re-run the leg with the gap named — **up to 2 extra rounds**. Don't ship a leg that failed its own critic.
- **Web-MCP fallback.** When the built-in fetch is blocked or thin on a needed review source (G2, Capterra, Trustpilot, App Store), tell the user once and use a web-research MCP if available:

  > Some review sources (e.g., G2, Capterra) block the built-in fetch. For fuller Deep mining, enable a web-research MCP — [Firecrawl](https://www.firecrawl.dev/) or [Exa](https://exa.ai/) (both ship MCP servers) — and I'll use it. Without it, I'll note where review coverage was thin and the copy leans more on reasoning than on real customer language.

  If such an MCP is connected (discoverable via tool search), prefer it for blocked sources; otherwise proceed and flag thin coverage in the self-critic / verification notes.

- **Checkpoint as you go — a long run must not lose its work.** A Deep run can hit a context or session limit mid-way. As each wave returns, append its result to the **single output file** as a checkpoint block (`<!-- checkpoint: wave N — work in progress -->` … ), so an interruption costs at most one wave. Keep the canon loading staged as specified in [canon](canon.md) — each writer agent reads only its slice, never the whole canon. The final assembly replaces the checkpoints with the finished three layers. Still one file (Rule 4) — never a second scratch file.
