# Product Requirements (PRD) — English / US edition

> **In one breath.** The skill no longer re-derives segments (that is `$nmt-market-research`) or invents value (that is `$nmt-craft-value-proposition`) — it **consumes** their output, and it runs **no research itself**. With no upstream artifact it does one of two things: **route** the user to run `$nmt-market-research` → `$nmt-craft-value-proposition` first (the proper path), or — if the user just wants requirements fast and already knows their segment and value — take the **segment + value straight from the user's description** (the fast path) and skip research entirely. It then adds a **"challenge the build"** gate before any requirement is written — *is building this even the right move, or is there a cheaper, more effective way to hit the same business goal?* — and writes the PRD for whatever wins. The deliverable is a **single PRD, short by default**: the one-page summary (what we're building · who it's for · the moment that proves it works · the single riskiest thing to validate before building · what to build first) is what most readers need; the full functional requirements and the ~90% edge-case table sit underneath as a deeper layer for whoever builds it. Internal methodology citations are kept out of the reader's reading flow; project rule numbers never appear in the output. Canon is **loaded progressively** — an eager core up front, staged files only at the stage that needs them. Landing/ad/GTM copy moved to `$nmt-craft-go-to-market`; analytics and a standalone unit-economics model are out of scope (unit economics survives only as a reasoning filter).

## Where this skill sits in the chain

```
$nmt-market-research   →   $nmt-craft-value-proposition   →   nmt-product-requirements   →   $nmt-craft-go-to-market
(segment + Jobs +      (the value hypothesis +          (THIS SKILL:               (landing + ad +
 wedge + competitors)   §11 implementation spec)         the build spec)            GTM/growth comms)
```

This skill is the **build** step. It takes a chosen segment with its Core Jobs and a value direction, challenges whether building is even the right move, and produces the requirements engineers and designers build against. It **does not** re-run segmentation, re-invent the value proposition, or write any customer-facing copy — those are the skills around it. **Never regenerate what an upstream artifact already contains; load it and build on it.**

## What this skill produces

**One file — the PRD. Its default face is the one-page summary; the full build spec sits underneath as a deeper layer** (so one document serves the co-founder skim, the skeptical read, and the engineer/designer build), all linked top-to-bottom:

1. **Layer 1 — What we're building** (~1 page, zero methodology words — **the default, what most readers need**): what we're building, who it's for, the one moment that proves it works (in plain words), the single riskiest thing to validate before building, and what to build first — each line drilling down to its reasoning. Forwardable to a co-founder who's never heard of the methodology.
2. **Layer 2 — The Reasoning** (2–4 pages, plain English): *why this build and not something else* — the challenge decision, the core capabilities and why, the failure cases that matter, the riskiest assumption + cheapest probe — each linking down to the full spec.
3. **Layer 3 — The Full Work** (the build spec engineers and designers build against): the challenge gate, the full functional requirements, the ~90% edge-case table, target users, competitive parity, success metrics, risk handling, and an explicit out-of-scope. Behind each requirement sits the methodology trail — every feature traced from the biggest task your product does on its own, end to end (its **Core Job**), up to the bigger task it serves (the **Big Job**), through how it creates value (its **value mechanic**), to the bar it has to hit (its **success criteria**) and the moment it first feels worth it (the **Aha moment**) — placed along the step-by-step path the customer walks (the **Critical Chain of Jobs**). That trail lives in a fenced trace line, out of the reading flow.

**Not produced:** landing/ad/GTM copy → `$nmt-craft-go-to-market`; analytics plan → out of scope; standalone unit-economics model → out of scope (unit economics is used only as a *filter* inside the challenge and ranking, never emitted as a document).

**Two modes:**
- **Quick (default, ~5–10 min):** one Codex agent, no internet, no subagents. Fills the PRD directly from the loaded artifacts + reasoning.
- **Deep (opt-in, longer):** subagents with web access refresh competitor parity and stress-test edge cases against real reviews. See "Deep mode" at the end.

---

## What this skill does NOT do

- **Does not re-derive segments or size markets** → `$nmt-market-research`.
- **Does not invent the value proposition or pick the target segment** → `$nmt-craft-value-proposition` (it consumes the §11 implementation spec).
- **Does not write landing, ad, or GTM/growth copy** → `$nmt-craft-go-to-market`.
- **Does not produce an analytics plan** (out of scope this version) or a **standalone unit-economics model** (unit economics is used only as a reasoning filter in S3/ranking).
- **Does not run interviews or execute the RATs** — it names the riskiest assumption to validate; the user runs it next.
- Quick mode: no internet, no subagents.
