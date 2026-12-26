## Plain-language output — segment words first, methodology in parentheses

**The reader of this output is a product person, not a methodologist.** Write the user-facing document in the plain, everyday language the target segments already use; when a methodology term genuinely adds precision, **lead with the plain meaning and put the term in parentheses the first time it appears** — never lead a sentence, bullet, or heading with a methodology label.

- ❌ *"Red Queen value-gap compression…"* · *"the Critical Chain of Jobs breaks at M4"* · *"load the Consideration Activators."*
- ✅ *"The free do-it-yourself option caught up, so your edge shrank even though you didn't get worse (in the methodology, a* Red Queen *effect)."*

**Who reads it** — the target segments (the essentials are inline here, so the skill stays self-contained and public-safe): US founders, indie hackers / vibe-coders, growth-stage PMs, senior PMs / VPs, and product marketers. Their vocabulary: *PMF, runway, pivot, a niche that pays, ship it, first paying customers, a roadmap I can defend, a metric that moves (not theater), positioning, conversion.* **Avoid the words they reject:** *scale fast, 10x, hockey stick, proven framework, growth / funnel hacks, 5 hacks* — and methodology jargon as the lead.

**Plain ↔ methodology** (say the left; add the right in parentheses, once, only when it earns its place — and don't stack terms in one sentence):

| Write it like this (lead) | term (pattern) |
|---|---|
| the bigger result they're really after | the Big Job 🅑 |
| the biggest task your product does on its own, end to end, and can't go higher right now | the Core Job 🅑 |
| the step-by-step path the customer walks | the Critical Chain of Jobs 🅑 |
| the exact step where they get stuck | a break in that chain 🅑 |
| how the product creates value — one named move from the playbook | a value mechanic 🅑 |
| getting the result for less time, effort, money, or stress than expected (the "wow" is just the signal) | value 🅑 |
| the few things they must learn or believe before switching | the Consideration Activators 🅑 |
| a real blocker that stops them using you, vs. just a worry | a Barrier (vs. a fear) 🅑 |
| the one assumption most likely to kill this — test it cheap, first | the riskiest assumption (Riskiest Assumption Test, RAT) 🅑 |
| **lead with the term →** the **Aha moment** — when the product clearly beats what they expected and it clicks | Aha moment 🅐 |
| **lead →** their **success criteria** — the concrete bars for "good enough" | success criteria 🅐 |
| **lead →** a **problem** — a tool doing a task worse than they expected | problem 🅐 |
| **lead →** a **segment** of people who do the same core task and judge success the same way | segment 🅐 |

**Never say to a user** *Positive / Negative Prediction Error* — write **Aha moment / Problem**. Spell out **RAT** (Riskiest Assumption Test) on first use.

**Precision still holds in the methodology layer.** Job-grammar discipline (Jobs as *"I want to + verb,"* levels named, terms capitalized) governs the internal-reasoning / debug files and Layer 3 (the full work), where full methodology language is expected. The *lead the reader sees* is plain; the *parenthetical and Layer 3* carry the precise terms.

---

## Readability rules (the PRD is for a builder who doesn't know the methodology)

The PRD's **default face is the one-page summary** — what we're building, who it's for, the moment that proves it works, the single riskiest thing to validate before building, and what to build first. That summary is what most readers need and is the first thing in the file. The full functional requirements and the ~90% edge-case table sit **underneath, as a deeper layer for whoever builds it** — present and complete, but never a wall the reader has to push through first. Between the two sits a short plain-English reasoning layer. Everything is linked top-to-bottom, so a doubter can drop one level to see *why this and not something else*, and an engineer or designer can go to the bottom for the full build spec. The full template is in [PRD structure](spec.md). The rules that make it work:

- **Three layers, escalating depth — state each conclusion once per layer, never twice at the same depth.** Layer 1 = what we're building (headline only). Layer 2 = the reasoning in plain English. Layer 3 = the full build spec (the challenge gate table, the full functional requirements with their Core Job → Big Job → mechanic → Aha mapping, the Critical Chain of Jobs diagram, the full edge-case table, metrics, risks). A conclusion is a headline in L1, a plain sentence in L2, and a full row/section in L3 — three depths, not three copies.
- **Drill-down links are mandatory.** Every Layer-1 line that a reader could doubt carries a `▸` link to its Layer-2 anchor; every Layer-2 claim links to the Layer-3 section that derives it. Use Markdown anchors: write `[the riskiest thing to validate ▸](#l2-risk)` and put `<a id="l2-risk"></a>` above the target. This is what makes the simple layers *trustworthy* — the reader can always click through to the build detail.
- **Layer 1 = minimal jargon, plain words lead.** Lead every line in plain product English a junior PM gets at a glance. A methodology term may appear **in parentheses** as a short plain gloss when it helps — but never *open* a line with a raw term, and keep jargon to a minimum. The one "moment that proves it works" is described in plain words. Short sentences — "explain it to a smart friend."
- **Layer 2 = plain language first, term glossed.** On first use, gloss a methodology term in 3–5 words in parentheses — e.g., *"the Big Job (the outcome the customer is really after)"*. Nested or repeated parenthetical glosses are fine — clarity beats purity. Link `glossary.md` once at the top of Layer 2. No big tables here — the full requirement, edge-case, and gate tables live in Layer 3.
- **No internal methodology citations in Layers 1–2.** Never write "per b2b.md §6", "per Rule 14", or any canon file path in the readable layers.
- **Layer 3 may carry methodology citations — but fenced, not inline.** Put canon references in a **methodology trace** at the end of a subsection, styled out of the reading flow, e.g.:
  > <sub>**▸ methodology trace.** Edge cases = Critical Chain of Jobs break sites × context variations (`critical-chain.md §7`; `job-structure.md §3, §11`); severity by importance (`critical-chain.md §5`).</sub>
  Never break a sentence of PRD prose with `(critical-chain.md §7)`, `(b2b.md §7)`, or `[the-algorithm.md §4]`. **Project-internal rule numbers (`CLAUDE.md Rule 7`, `CLAUDE.md Rule 12`) never appear in ANY layer of the output** — they are for your reasoning only, never the reader's PRD.
- **The methodology trail behind a requirement moves into the fenced trace — not the readable requirement.** A non-expert reads a `mechanic: {name}` tag on every requirement as framework-compliance theater, not "what to build." So the readable requirement carries only **what to build + acceptance criteria**; the trail — main task (Core Job) → bigger task (Big Job) → how it creates value (the mechanic) → the moment it feels worth it (the Aha) — drops into the requirement's `▸ methodology trace` line (kept — it is the audit trail for anyone who wants it — but out of the reading flow). Strip any canon file path from it (the mechanic *name* stays; the file reference does not).
- **Disclaimers once.** The two-part disclaimer appears **once** (top of file), plus a one-line pointer in Layer 1. Do not repeat the full disclaimer block lower in the file. (Search the file before shipping — the disclaimer wording should hit at most twice.)
- **Keep source links** for external facts (Rule 2).

**Enforcement gate (these kept getting skipped in real runs — check each before writing the file; full version in `../../READABILITY-CONTRACT.md`):**

- **Unique, resolving anchors.** Every `▸` drill-down link points to its own unique `<a id="…">` that exists **exactly once**; no two links share a target. Before shipping, list every `▸` target and confirm each resolves.
- **Inline-gloss opaque Layer-3 table headers.** A non-obvious column header (in the edge-case, requirement, or gate tables) carries a 3–6-word plain gloss right there. Don't rely on the glossary file.
- **The readable requirement is clean.** Per requirement, the reader sees what-to-build + acceptance criteria; the methodology mapping (`mechanic:` etc.) lives only in the fenced trace.
- **In HTML, every term is glossed on first use** — `<abbr title="…">` on each abbreviation and methodology term, and no tooltip explains one term with another (see "Output file").
