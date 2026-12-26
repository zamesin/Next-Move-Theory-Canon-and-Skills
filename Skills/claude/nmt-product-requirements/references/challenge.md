## S3 — Challenge the build (the gate)

**This runs before any requirement is written.** Source: `the-algorithm.md §4 Step 1`, `subtraction.md`, `local-vs-global-optimum.md`, `rat-key-theses.md §10`, `value-creation.md §1, §14, §17`. The point is not to talk the user out of building — it is to make sure the build is the **most energy-efficient way to perform the business Job**, because *the planning unit is the value hypothesis, not the feature.*

**Question the inputs taken as given (`PRODUCER-CONTRACT.md §3`).** The challenge is also where the segment + value + business goal handed to you get interrogated, not accepted. Before laddering, ask: *is the Job / segment / value I was handed the customer's real one, or the team's projection of it?* A build that is internally perfect but aimed at a Job the customer doesn't actually have is the most expensive failure — surface that doubt here, and feed it into the four moves below.

Run these four moves (hold the result in context):

1. **Ladder the business goal up (5 Whys).** *Why build this? → in order to do what? →* climb 3–5 levels (feature → conversion → sales → margin → the strategic goal). Name the **real business Job** the build is meant to serve. The thing handed to you is frequently a mis-set goal; analyzing *how* to hit a mis-set goal is the most expensive early waste (`the-algorithm.md` Step 1).
2. **Subtraction-first.** Ask the one question that travels across pillars: *"What can we **remove** from this product / segment / chain / assumption-stack that would produce a comparable or larger effect for less cost?"* Hold the invisible-product asymptote: *"What would it look like for the customer to reach this outcome with no product to interact with at all?"* (`subtraction.md §2–§3`).
3. **Local-vs-global check.** Is the proposed build an **additive local-optimum** move (improve the current product/segment/model — low risk, capped return) when a **global-optimum** move (move-up-a-level, change segment, change business model, capture Previous/Next Job) would return multiplicatively more? Name the choice explicitly; don't drift into local by default (`local-vs-global-optimum.md`).
4. **Generate the more-effective ways.** Walk the value-creation mechanics over the segment's Job Graph and generate **2–4 alternatives** to building the thing as specified — each one a concrete way to perform the business Job *more energy-efficiently*. Lead with the two dominant mechanics (**move up a level**, **kill a Job**) and the cheapest-probe forms (concierge, no-code, done-for-you, partner, capture the Previous Job, "do nothing"). For each alternative state: the **mechanic**, **what it removes/adds**, **cost-to-build vs. the original**, a **unit-economics-direction** sanity check (does the value convert to margin?), and the **riskiest assumption** it carries (RAT drop-it: which alternative removes risk rather than adding it).

Then present the choice:

```
Q "Here's the build as specified, plus {N} potentially more-effective ways to hit
   the business Job '{laddered business Job}'. Which do we write the PRD for?"
  - "Build it as specified"           [+ one line on why it's the right call]
  - "{More-effective way 1}"           [mechanic — what it removes — cost vs. original]
  - "{More-effective way 2}"           […]
  - "Blend — I'll describe"
```

**Lock the winning build subject.** If a more-effective way wins, the PRD is written **for that** — re-anchor the Core Jobs / Critical Chain of Jobs on the chosen approach before S4. Hold the decision (and the alternatives not taken, with reasons) in context.

**The challenge verdict is "validate first, then build" — never "build now" (`PRODUCER-CONTRACT.md §4`).** Picking a build subject is *not* a green light to start engineering. By the methodology, the next step after locking the subject is to validate its riskiest assumption cheaply — interviews, a fake door, a concierge run — *before* committing build time; the MVP is a probe, not the product. If the run prints any GO-style verdict on the build decision, write it as **`GO (to validation)`**, never bare `GO`, and gloss it once: *"worth building toward — but the next move is to validate the riskiest assumption in the field, not to start the build."* Layer 1's *"single riskiest thing to validate BEFORE building"* and the validation-debt line carry this through to the reader.

> Keep this proportionate. For a small, well-validated feature on a working product the challenge may be one paragraph that confirms the build; for a from-scratch product it is the highest-leverage step in the run. Do not manufacture alternatives for symmetry — if the specified build genuinely is the most efficient way, say so and move on.
