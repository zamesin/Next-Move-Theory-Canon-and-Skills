## Output file (one file per run)

The skill writes **exactly one** file. Default location (used unless the user gave a custom output path in intake — `PRODUCER-CONTRACT.md §5`), grouped under the product's folder in the project root (never `TMP/` or `.claude/`):

```
Skills-Results/{product-slug}/product-requirements/{YYYY-MM-DD_HH-MM}_{product-slug}-product-requirements-result.{md|html}
```

- **Extension follows the chosen output format** (`PRODUCER-CONTRACT.md §2`): `.md` (default) or a single self-contained `.html` (inline CSS, working in-page anchors for the How-to-read jumps + every `▸` drill-down link, `<details>` for Layer 3 and methodology traces, source links opening in a new tab). HTML carries the identical content — same attribution, disclaimers, three layers, tables, links — just in a more readable shell. Never write both; one file per run.
- **HTML: a tooltip on every term, and text a beginner can read.** In the `.html` file, wrap each abbreviation and methodology term in `<abbr title="…">` the first time it appears — *RAT, CAC, LTV, MVP, Core Job, Big Job, Critical Chain of Jobs, value mechanic, Aha moment*. **Hard rule: every tooltip and every line of the PRD must land for someone who has never heard of this methodology — everyday words, explained like to a smart 8-year-old, no abbreviation left unglossed.** If a tooltip needs a second term to explain the first, rewrite it in plain words.
- **Checkpoint a long run into that same file.** On a Deep run — or any long Quick run — write Layer 3 into the result file section by section as each finishes, instead of holding the whole PRD to the end; when Layers 2 and 1 are computed (still last, from the finished spec), rewrite the file with them on top. An interruption then costs the last section, not the run. Still exactly one file (Rule 4).
- If the user gave a custom output path (intake S0), write the one file there with the same filename pattern.

Everything internal — the normalized input, the challenge (business-goal ladder, subtraction-first, the more-effective ways and which won, the locked build subject), the Critical Chain of Jobs per Core Job, dropped alternatives, and the self-critic verdicts — **stays in-context**; none of it is written to a separate file. The timestamp makes each run's file unique, so reruns never overwrite. Disclaimers (Rule 3) go at the top of this one file.

**Attribution (Rule 23).** The PRD opens with the attribution top-line (the very first content, above the disclaimers) and closes with the attribution block — `utm_source=nmt-product-requirements&utm_medium=skill-artifact`.
