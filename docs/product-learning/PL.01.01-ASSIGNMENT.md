# PL.01.01 — First introductory lesson (assignment only)

> **Historical. Don't start work from this.** It was carried out in PR #23. PL.00.04 proposes replacing the result and the 14/18 gate below, pending owner approval. See [supersession](SUPERSESSION-PR-23-24.md).

Status: prepared for owner review; **do not execute under PL.00.03**.

## Bounded target

Improve existing **`session-01/module-01/lesson-1.1`**, `learning/session-01/01-product-identity.md`, heading `## Lesson 1.1 — What is Thunderbolt?`. Keep this exact heading ID, module, original progress records and shared Exercise 01 association. This is P01's canonical introductory lesson. Track C `track-c/module-01/lesson-1.1` remains a comparison/reference, and core 1.4 is the later deeper request trace. No other lesson rewrite or app code.

## Why this lesson first

Audit: **substantial revision**, not complete rewrite. The workspace/model distinction and simple conceptual diagram are useful, but the short text names models, agents and tools before giving a first concrete task, actual screen responsibilities or a client/backend route. Homepage exploration and six first impressions do not test whether a novice can distinguish the workspace from inference or its backend. There is no explicit lesson outcome or prerequisite bridge. Core 1.2 (three pillars) is a later complete-rewrite priority; its condition-dependent claims should not be smuggled into 1.1. PR #19's Track C rewrite demonstrates a useful request-path explanation but is unmerged and must not be copied or treated as a verified running product.

## Intended outcomes

After the lesson a novice can: (1) explain in plain language what Thunderbolt supplies and what a model/provider supplies, (2) identify user, client/workspace, backend, model and optional tool/agent roles in a simple synthetic question, (3) identify one boundary at which data or cost depends on the chosen route, and (4) classify a current documented claim versus an unverified or planned one with a relevant source. Do not require MCP, ACP, hosting or account administration expertise.

## Research and teaching requirements

- Read existing core 1.1/1.4 and Exercise 01; Track C 1.1 and PR #19's alternative; official Introduction, Using, Customize, Connections and FAQ as relevant. Pin source revision for any implementation assertion. Check installed-release/platform applicability and V01 before giving exact UI instructions.
- Teach model, provider, client/workspace, backend and optional tool/agent as short prerequisite explanations; distinguish a conceptual flow from a universal implementation route. A backend requirement or standalone path must be qualified by the current supported mode. No live product testing claim unless a named build was actually tested.
- Use a synthetic, harmless question such as asking for a short packing-list summary; trace which component receives the message and which produces the answer. Provide a worked comparison of built-in and optional external-agent routes only to the extent supported by current documentation; do not imply they share permissions or subscription entitlements.
- Explain where an analogy (workspace as a desk, model as an answer-producing service) stops working. Revise the diagram only if it clarifies request direction or data boundary; include a textual explanation.
- Add a fresh classification/trace question with answer and explanatory feedback (in a suitable existing exercise/review location), plus a short independent teach-back. A paper trace is conceptual, not credited as a successful chat. Preserve Exercise 01 prompts unless a separately justified bounded edit is necessary.

## Acceptance and verification

Meet [the standards](LESSON-QUALITY-STANDARDS.md) and [rubric](LESSON-ACCEPTANCE-CHECKLIST.md): at least 14/18, all dimensions at least 2, no critical failure. Reviewer must locate each answer in taught material, trace the synthetic message correctly and identify one limitation. Claim-level links must support what they say; mark source-only evidence and unresolved V01. Keep the lesson concise enough for novice comprehension without a word quota.

Validate exact heading-derived stored ID and manifest/exercise association before/after; inspect diff for accidental edits to other lessons; run applicable content/parser tests and reader/browser checks if rendered Markdown changes warrant them; verify links and record actual results. No product-use claim from tests of the Learning Hub renderer. If PR #19 merges first, inspect its new `lesson-1.4`, changed Track C headings and mapping before authoring. Deliver a bounded draft PR and owner handoff in a **future authorized checkpoint**; no deployment or merge by default.
