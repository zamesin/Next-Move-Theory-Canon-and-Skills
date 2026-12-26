## The pipeline (S0 → S6 with critic gates)

```
S0  Intake & Route ───(human: input path, mode, target segment)
     │
S1  Dominant success criteria + anchors ──────────► GATE-1 ─┐
     │                                                        │ loop ≤2 rounds,
S2  Job-Graph substrate (Micro + Critical Chain of Jobs) ─► GATE-2 ─┤ then escalate to human
     │
S3  Value-hypothesis GENERATION (divergence) ─────► GATE-3 ─┤  ⇇ Deep: parallel mechanic-family
     │   "strongest / fastest / cheapest way"                │      agents + reviews-mining
S4  Feasibility · Cost · Competitiveness FILTER ──► GATE-4 ─┤  ⇇ Deep: web-grounded competitor matrix
     │   + unit-econ + RICE → top 1–2
S5  De-risk (RAT cards) ──────────────────────────► GATE-5 ─┘
     │
   ──(human: pick PRIMARY vs SUPPLEMENTARY)──
     │
S6  Synthesize artifact (US value-prop + appendix + impl spec) ► GATE-6 (panel) ──(human: ship)
```

This is the value-creation algorithm (`value-creation.md §11–§14`, inside the `the-algorithm.md` strategic spine) with `nmt-key-theses.md §4` as the unit-economics filter and `rat-key-theses.md` as the de-risking layer. The spine is a **prompt-chaining workflow with an evaluator-optimizer gate after each substantive stage** — not an autonomous agent.

### The critic / gate design (shared by every GATE)

Each GATE is an **adversarial, binary, evidence-citing critic grounded in the canon** — in Quick mode a self-critique pass, in Deep mode a separate critic agent. The verdict rule:

```
You are an adversarial reviewer. REFUTE the output; find the strongest reason each
criterion FAILS before deciding it passes. Default to REJECT under uncertainty — a
criterion passes ONLY with a cited span of evidence. Do NOT rewrite; only judge + instruct.

Per criterion → { verdict: pass | fail, evidence: "<exact span>", critique: "<specific, actionable>" }
Overall      → { overall: pass | fail, blocking: [...], fix_instructions: "<ordered changes>" }
Binary verdicts only — no 1–5 scores.
```

- **Hard checks are deterministic, not LLM-judged** — run them as code-style checks (Job grammar = one `I want to + infinitive`; every external number carries a clickable link; a hypothesis is stated as `mechanic × Core Job × criterion × alternative`, never as a bare feature).
- **Loop control:** generate → judge → `pass` ships; `fail` feeds `fix_instructions` back to the generator. **Max 2 rounds**, then escalate to the user (prevents the self-correction-degradation failure mode). If a round's critique repeats the prior round's unresolved issues, escalate immediately.
- **GATE verdicts stay in-context**, not in the user-facing file.
