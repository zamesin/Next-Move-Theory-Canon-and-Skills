## Deep mode (subagents + web)

Same S0→S3 with the human; S4 parallelized and web-grounded. Agents are spawned with Codex's available execution (parallel subagents if your build supports them, otherwise sequentially in one context). Each agent reads **only the canon slice its wave needs** (per "Methodology — source of truth (progressive loading)"), **returns its result in its final message — no files**, keeps canon paths out of its prose (the orchestrator fences any that belong in Layer 3), and links every external source. The orchestrator holds all returns in context and writes the single output file.

```
Wave 1 (parallel):
  [PARITY]  Competitor-parity refresh — only if upstream parity is stale or absent. Reads eager core only.
            Given the upstream competitor set, confirm/extend the parity table from live sites + reviews in the
            USER'S market and language; mark what competitors close poorly (the wedge). ≤8 fetches. → returns
            the parity table in-message.
  [CHAIN]   Critical Chain of Jobs builder — reads eager core (critical-chain.md + job-structure.md) + value-creation.md.
            Given the input + the challenge, consume the upstream chain (Path A §11 spec) and extend it with
            shapes + break sites; build from scratch only on Paths B/D (per §4.0). → returns the chain in-message.
Wave 2 (sequential): PRD designer — reads eager core + value-creation.md + value-creation-mechanics.md. Given the
            input + the challenge + the chain + the parity return, write Layer-3 functionality (§0–§3, §5–§8) — the
            readable requirement is what-to-build + acceptance criteria; the Core Job → Big Job · mechanic · Aha
            mapping goes in each requirement's fenced `▸ methodology trace`. → returns the Layer-3 body in-message.
Wave 3 (parallel):
  [EDGE]    Edge-case analyst — reads eager core + job-types-and-properties.md (+ b2b.md only if B2B). Given the
            chain + the PRD body + reviews (web), generate the ~90% edge-case table, chain-break-driven, severity
            by importance. → returns the table in-message.
  [CRITIC]  Adversarial self-critic — run the self-critic criteria incl. the layer/citation checks; return
            fix_instructions (≤2 rounds, then escalate).
Orchestrator: hold all returns in context; assemble Layer 3 (merge §3 with Critical/High edge cases), checkpointing
            each finished section into the result file as it lands; apply critic fixes; fence methodology citations
            into `▸ methodology trace` lines; **compute Layer 2 then Layer 1 LAST** from the assembled Layer-3 spec,
            wiring drill-down links to the anchors; rewrite the single result file in final order (top disclaimers
            once → Layer 1 → Layer 2 → Layer 3); chat summary.
```

Web caps: parity ≤8 fetches; edge-case review mining ≤8. Source links mandatory (Rule 2); never invent sources or numbers.

### Deep-mode QA — evidence floor + self-critic loop + web-MCP fallback (`PRODUCER-CONTRACT.md §6`)

- **Evidence floor (not just the cap).** Treat each web leg's lower bound as a *floor*, not only a ceiling: the PARITY leg and the EDGE review-mining leg may not return "done" until each has hit a real minimum of distinct sources for its task **or** explicitly reported *why* fewer were possible (blocked, none exist). "Made two queries and stopped" is a failure state, not a completion — the leg re-runs.
- **Self-critic loop on each leg.** After PARITY and EDGE return, the CRITIC runs a short pass on each: *enough distinct sources? are the load-bearing parity / edge-case claims actually verified against a source? any methodology error (a feature with no Core Job → Big Job ladder or no mechanic; an Aha set to signup/login; edge cases that are a generic QA list, not Critical Chain of Jobs breaks)? gaps left?* If a leg fails its critic, **re-run it with the gap named — up to 2 extra rounds**; don't assemble the PRD on a leg that failed its own critic.
- **Web-MCP fallback.** When the built-in fetch is blocked or thin on a needed source (G2, Capterra, local-market competitor sites), tell the user once and use a web-research MCP if one is connected:
  > Some sources (e.g., G2, Capterra) block the built-in fetch. For fuller Deep parity and edge-case mining, enable a web-research MCP — [Firecrawl](https://www.firecrawl.dev/) or [Exa](https://exa.ai/) (both ship MCP servers) — and I'll use it. Without it, I'll note where coverage was thin.

  If such an MCP is connected (discoverable via tool search), prefer it for blocked sources; otherwise proceed and flag thin coverage in the verification checklist.
