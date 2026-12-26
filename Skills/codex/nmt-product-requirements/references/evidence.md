## Claim statuses — and confidence scaled to the input

**Every claim in the PRD carries one of three statuses, visibly.** The reader must always be able to tell where a line came from:

- **Backed** — a quote, a number, or a document stands behind it. Say which (*"from the sales calls you shared: 7 of 12 named setup time"*); external sources are clickable links (Rule 2).
- **Derived** — it follows from something backed. Say from what (*"derived from the segment's stated bar: under 10 minutes to first result"*).
- **Hypothesis** — my own guess, marked as such in plain words (*"my hypothesis, unverified"*).

Two hard rules sit on top:

- **A number a person said is that person's opinion, not a market figure.** *"60–70% of deals go through tenders"* from a sales lead is written *"per the sales lead — their estimate, not a measured figure"*, and never feeds sizing, pricing, or a requirement's acceptance criteria as if it were data.
- **Anything I invented that appears in none of the inputs lives only under "Hypotheses to validate."** A capability, a guarantee, a workflow, or a customer need that no interview, document, or user statement mentions — a warranty nobody asked for — may appear as a hypothesis to test in §7 risk, never inside the functional requirements, the value line, or Layer 1 as if the customer wanted it.

**Confidence is computed from the input, not asserted.** Count what actually arrived — an upstream artifact, interviews, analytics, documents. When the run has none of them (Path D with a description only), the PRD says so at the very top, and Layer 1 reads in ranges:

> ⚠️ **Thin input.** This PRD was written from a description only — no interviews, no analytics, no upstream research. Numbers are ranges, not point estimates, and the segment and its Jobs are hypotheses. The three inputs that would most raise accuracy: {top 3, concrete — e.g., 5 interviews with people who already pay for the current alternative · the activation funnel by weekly cohort · the margin per customer}.

Use ranges wherever the input is thin, and keep the hedging proportional — a PRD built on a real value-proposition artifact plus interviews should read more confidently than one built on a paragraph. This is separate from the fixed disclaimers: those are always there, this one is computed from what the user gave you.
