# Reusable lesson authoring template and workflow

> **Historical.** The PL.00.03 version from PR #22 at `a22d704`. The provisional replacement is [here](../../LESSON-TEMPLATE.md). Don't use this for new lessons.

Status: template for later authorized checkpoints. Do not paste every field verbatim into the Learning Hub.

## Compatibility

Lessons live in `learning/<collection>/<number>-<module>.md` with `## Lesson X.Y — Title` headings and shared `## Exercise NN — ...` sections. The parser derives the stored lesson ID from the numeric heading; preserve the existing heading number and file/module placement. Consult the existing `session.json`, shared exercise questions and discussion notes before editing. In Markdown, use prose, tables, fenced code/Mermaid and ordinary links already supported by the content pipeline; verify rendering before adding any new construct. Draft a bounded replacement **inside** an existing lesson heading; do not reorder headings to improve flow without a separately reviewed progress/ID plan.

## Working outline (adapt to the type)

```md
## Lesson X.Y — Existing title

<A concrete learner question and why it matters for Thunderbolt.>

<By the end, the learner can [observable action] under [conditions].>

<Prerequisite bridge: define the minimum new terms; link a specific earlier lesson if useful.>

<Explain the mechanism in sequence, with a product-specific example and a relevant diagram if it clarifies the relationship.>

<Worked case: synthetic input, predicted result, explanation, relevant source and version.>

<For practical lessons: prerequisites, route and cost check, safe steps, expected observation, independent check, failure branch. Mark any unperformed steps as proposed.>

<Important limitation or misconception, including conditions that change the result.>

<Fresh transfer question or explain-in-your-own-words prompt. Supply answer and reasoning in the existing exercise/instructor location or an appropriate review section.>

<Specific official sources and pinned implementation sources as needed; evidence labels where claim status could be confused.>
```

Reference lessons may be a structured lookup table without a full narrative; conceptual lessons need not include steps. An analogy is optional and must disclose where it breaks. Do not add headings or prose merely to satisfy this outline.

## Claim ledger for research notes

| Claim | Class | Evidence and date | Version/platform/route | What remains unknown |
|---|---|---|---|---|
| Example: workspace is distinct from model | Officially documented, untested here | Exact introduction URL and section, accessed date | Documentation revision or unknown | Installed behavior |

Classes: **observed in named build**, **officially documented but not personally tested**, **general technical principle**, **planned**, **inferred**, **unverified**. A source read is not a runtime test. If documents disagree, preserve both claims and the decision-impacting uncertainty until release-specific evidence resolves it. Never infer a subscription allowance or absence of a permission check from protocol names.

## Five-stage workflow

1. **Research:** Read the audit entry, original lesson/exercise, crosswalk placement, official page(s), relevant pinned source and open V items. Record baseline file, ID, source date and contradictions.
2. **Write:** Pick one or two measurable outcomes; teach the prerequisite bridge and worked case before asking for independent investigation. Keep only necessary facts and source links. Do not substitute feature promises for current behavior.
3. **Review:** Use [quality checklist](../../LESSON-ACCEPTANCE-CHECKLIST.md). Have a technical reviewer check claim/source fit and a novice reviewer try the explanation or conditional exercise. Mark reviews actually done.
4. **Integrate:** Change only the authorized lesson/exercise and necessary linked editorial docs. Check headings, IDs, JSON manifests, exercise association, links, progress compatibility and W03.01 overlap. Avoid app code or reader changes unless separately authorized.
5. **Verify:** Run relevant content validation and renderer/browser checks for changes that affect the app; test steps on a named accessible instance only if permitted. Record exact commands/results, skipped checks, blocked labs and what each check proves. A build passing does not prove product behavior or educational comprehension.
