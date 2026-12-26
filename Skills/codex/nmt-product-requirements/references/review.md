## S5 — Assemble, self-critic, summarize

Run the **self-critic** over the draft (Quick: a self-critique pass; Deep: a separate critic agent), fix in place, keep verdicts in-context. Then write the single result file and give the user a brief chat summary: what the challenge decided, what the PRD covers, the Aha Moment, the riskiest assumption to validate first, and the file path. Offer the handoff: *"Feed this PRD to `$nmt-craft-go-to-market` for landing + ad + GTM copy."*

### Self-critic criteria (methodology only — format is guaranteed by the template)
1. **No segment re-derivation, and the consumed segment passed the sanity check** — the segment/Core Jobs were consumed from an upstream artifact or taken from the user's description, never discovered inside this skill; and the cut is Core Jobs + success criteria, not a purchase channel, an industry with identical criteria, or a demographic (S1 check).
2. **Challenge ran first** — the business goal was laddered, subtraction-first asked, local-vs-global named, and the PRD is written for the *winning* build subject.
3. **Every feature ladders Core Job → Big Job AND names a value mechanic** — no bare features.
4. **Aha Moment is a real positive-prediction-error event**, placed as far left as the chain allows — not signup/login.
5. **The Critical Chain of Jobs is explicit per Core Job**, with shape and break sites marked.
6. **Edge cases are chain-break-driven and context-spanning**, ~90% coverage, severity by importance — not a generic QA list.
7. **Success criteria are concrete** (direction + level) and map to the success metrics.
8. **Out-of-scope names the anti-segment and the subtracted Jobs** — focus is visible.
9. **Disclaimers present; external sources are clickable links; US-context analogs; no PPE/NPE**.
10. **Step ledger ran** — every stage S0–S5 checked off by name; a skipped stage (e.g., the challenge collapsed to a one-line confirm) was declared, never silent.
11. **User claims stayed hypotheses** — ledger claims tagged (data / observation / hunch); no requirement or challenge-verdict rests primarily on a single unverified user hunch without saying so; nothing from the user's existing materials was carried into the PRD as a settled decision without confirmation; files found in the working directory were listed and read only after permission (with the local-processing notice).
12. **Every claim carries a status** — backed / derived / hypothesis, visibly; a number someone said is labeled as that person's estimate, not market data; nothing I invented that appears in no input sits inside the requirements or the value line — it lives under "hypotheses to validate."
13. **Confidence matched the input** — the Thin-input banner + ranges + the top-3 accuracy-raising inputs are present when the run had no interviews, analytics, or upstream artifact; the hedging is proportional, not boilerplate.
14. **The user's market ran through the whole PRD** — market and customer language captured in intake (or the assumed default announced); competitors, parity, channels, price anchors, regulatory edge cases, and examples come from that market, with no US or Russian defaults pasted in.

- [ ] Plain-language-led — the PRD leads in the reader's own words; methodology terms only in parentheses (never jargon-first); Layer 3 may stay in full terms.
- [ ] **Three layers present and correctly leveled** — Layer 1 (minimal jargon, plain words lead, terms only in parentheses, forwardable), Layer 2 (plain reasoning, terms glossed), Layer 3 (the full build spec). No conclusion is repeated at the same depth across layers.
- [ ] **Drill-down links resolve and are unique** — every Layer-1 line links to a real Layer-2 anchor; every Layer-2 claim links to a real Layer-3 anchor; every `#l...`/`#disclaimers` target exists **exactly once** and no two links share a target.
- [ ] **Readable requirement is clean** — per requirement the reader sees what-to-build + acceptance criteria only; the `Core Job → Big Job · mechanic · Aha` mapping lives in the fenced `▸ methodology trace`. Opaque Layer-3 table headers carry an inline plain gloss.
- [ ] **Disclaimers once** — full two-part disclaimer at top only; Layer 1 has the one-line pointer; Layer 3 does not repeat the block.
- [ ] **Citations fenced** — no canon path or `Rule N` inline in Layers 1–2 or in Layer-3 prose; any canon reference sits in a `▸ methodology trace` line. **No `AGENTS.md Rule N` appears anywhere in the output, in any layer.** The mechanic mapping carries the mechanic *name* but no canon file path.
- [ ] Step ledger ran — every stage S0–S5 checked off by name; any skip was declared, never silent.
- [ ] **Producer contract satisfied (`../../PRODUCER-CONTRACT.md`)** — helicopter-view printed before the first question (§1); output-format and output-path asked in intake, and the file written in the chosen format at the chosen location (§2, §5); all user input + the upstream artifact treated as hypothesis, the **"What you told me — and the risks I see in it"** block present, and no scope rests primarily on an unvalidated input without saying so + a RAT row (§3); the **validation-debt line** present in Layer 1 and any GO-style build verdict written as **`GO (to validation)`**, framed as "validate first, then build" (§4); on Paths A/B the hand-off asked what upstream debt was retired and re-tagged the rest (§4c); in Deep mode each web leg met its evidence floor + passed its self-critic, with the web-MCP fallback offered when fetch was blocked (§6).
