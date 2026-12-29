# Product Learning lesson quality standard

> **Historical.** The PL.00.03 version from PR #22 at `a22d704`. The provisional replacement is [here](../../LESSON-QUALITY-STANDARDS.md). Don't use this for new lessons.

Status: proposed editorial standard for owner review. Applies to future lesson work, not retroactive progress.

## Design from the learner's task

For each existing qualified lesson ID, state what a beginner can **explain, distinguish, predict, perform or verify** afterward and what observable answer would show it. Record actual prerequisite concepts and teach missing ones in place or link to a specific earlier lesson. Start with a real question or small synthetic task, then explain its mechanism from first principles: actors, input, decision, result and boundary. Define unfamiliar terms at their first use. Separate Thunderbolt's workspace, client, backend, model/provider, tools and external agents when the distinction affects the task.

Give enough technical detail to explain *why* the example works: configuration ownership, routing, persistence, permission or failure mode as relevant. Connect each general concept to a documented Thunderbolt behavior and its conditions. Use a worked example with explicit inputs, expected outcomes and reasoning; analogy may build intuition but must identify where it stops matching the real system. A diagram should clarify a relationship or sequence and have labeled actors/data/boundaries, an accessible text explanation and a source/assumption label; avoid decorative diagrams.

Link primary official documentation to the **specific** relevant claim or section. Pin upstream source/revision for implementation-level observations. Record access date, version/platform when material, and differences between documentation, source and observed behavior. A homepage or list of five unrelated links is not proof. Distinguish four claim types in prose or a compact evidence ledger: verified product behavior with actual test environment/evidence; documented but untested functionality; general technical background with an appropriate primary source; planned features or hypotheses. Mark unverified assumptions as questions or conditional cases. Never imply personal testing from source inspection.

Where practice is appropriate, provide prerequisites, a safe synthetic fixture, steps, expected observable result, independent correctness check and one likely failure with a diagnosis path. Include misconceptions and limitations that change a learner's decisions (for example local storage versus remote inference, sign-in versus model access, sync versus backup, MCP server enablement versus external-agent approval). Ask a question requiring application to a fresh case; provide correct answer, explanation of wrong choices and a remediation pointer. Request an independent explanation in the learner's own words when it demonstrates transfer. Revisit prior concepts at higher difficulty, instead of repeating the same caveats. A blocked lab is labeled blocked and never becomes observed practice.

## Requirements by lesson purpose

| Type | Essential evidence of learning | Suitable depth and assessment |
|---|---|---|
| Conceptual | Learner explains actors and causal boundary and applies the distinction to a new scenario. | Plain-language mechanism, contrast with nearby concepts, worked comparison, misconception, sourced product instance; a short teach-back or prediction with reasoning. No forced UI procedure. |
| Technical | Learner traces a specific request/configuration/data path and identifies control and failure points. | Version-scoped architecture, precise terms, source-backed payload/diagram or configuration example with placeholders, trade-offs and uncertainty; analyze a changed condition or failure. No claim that source code was executed unless it was. |
| Practical walkthrough | Learner reproduces a documented safe outcome and checks it independently. | Exact prerequisites, environment/route, synthetic inputs, steps, expected observations, checks, diagnosis/recovery, access/cost boundaries; distinguish performed test from proposed walkthrough. If no accessible instance, publish as a paper exercise or conditional guide, not a tested walkthrough. |
| Reference | Learner can locate the correct fact and tell when it applies. | Searchable scope, precise definitions, conditions, version/date, source and related concepts; a scenario lookup is useful, but no artificial linear narrative or required quiz for a reference table. |

No minimum word count, obligatory section set, or universal diagram quota. Editors may combine, move or omit sections if the learner can still meet the intended outcome. The [checklist](../../LESSON-ACCEPTANCE-CHECKLIST.md) assesses evidence and understanding, not formatting or length.

## Research and editorial safeguards

Use the audit's V01–V14 register to choose checks; prioritize installed release and platform for behavior-sensitive assertions. Preserve useful source-pinned technical sections unless superseded with documented evidence. Existing `lesson-X.Y` IDs are derived from headings in the application parser; any lesson change must preserve exact ID, module location and progress semantics unless a separately authorized migration exists. Existing module exercises may contain useful prompts; review their feedback and alignment rather than blindly duplicating them. Authoring standards do not authorize lessons to be rewritten in PL.00.03.
