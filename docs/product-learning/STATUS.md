# Product Learning status

**PL.00.01 — audit complete; awaiting owner review.** Date: 2026-12-28 (America/Toronto).

Baseline: [`f79f1e1095a0cea06da16cc4038e4b983a481662`](https://github.com/jenozu/thunderbolt/tree/f79f1e1095a0cea06da16cc4038e4b983a481662). Dedicated branch: `docs/pl-00-01-curriculum-audit`.

## Delivered

- [Curriculum audit](PL.00.01-CURRICULUM-AUDIT.md): actual inventory, individual ten-criterion scores, content-specific weaknesses, factual-confidence distinctions, curriculum-wide findings, improvement priorities and outstanding verification.
- [Persistent lesson register](LESSON-AUDIT-REGISTER.md): all 84 discovered lessons; 80 reviewed and four proposed-feature lessons excluded; module inspection ledger and resume instructions.
- This checkpoint handoff. Only these three Markdown files are changed.

## Coverage and conclusion

| Collection | Reviewed | Excluded |
|---|---:|---:|
| Original Sessions 1–10 | 45 | 0 |
| Existing architecture/runtime/shared glossary in Track B | 5 | 4 proposed-feature lessons |
| Documentation Deep Dive (`learning/track-c`) | 30 | 0 |
| **Total** | **80** | **4** |

The original course provides useful conceptual and evidence-handling scaffolding, but first-use setup and everyday product capabilities are under-taught before portfolio work begins. Documentation lessons often replace explanation with generic objectives and assigned paper investigations. Several appended technical sections are substantially stronger and should be preserved.

Disposition totals: **23 minor improvements; 49 substantial revisions; eight complete rewrites.** Severity is separate from priority: improve identity/first-use, request/data/permission boundaries and everyday product understanding before cloud deployment depth or portfolio packaging. This is a recommendation only; no revised curriculum, lesson standards or replacement prose was created.

Confirmed observations include Session 1's 105-minute module sum versus 120-minute session field, an inconsistent conversation-state definition, a current Organization Resources coverage gap, and configuration/project-scope qualifications needing attention. Do not mistake an unresolved product claim for a confirmed factual error.

## Validation and limitations

- Inventory independently reconciled with the existing `loadContent()` parser: 12 collections, 34 modules, 84 lessons, 34 exercises. The 80 in-scope lessons map to 32 shared exercises.
- Checked all 80 assessments have exactly ten scores in the 1–5 range, distinct stable IDs, source locations and a disposition; all 84 register entries match the actual catalog.
- Checked report/register totals, pinned source line locations, relative Markdown links and the documentation-only file allowlist; `git diff --check` passes.
- Reopened 16 selected public primary references; not a full source-code audit or a factual sign-off for every linked source. Canonical glossary read fully; 13 of 81 Word Bank entries sampled. V01–V14 in the report retain outstanding runtime, source, billing, terminology, coverage and usability verification.
- Production URL returned an anonymous Vercel SSO redirect. Authenticated rendered review and personal Thunderbolt execution were not performed. No paid services, model/agent tests or real company data used.
- Full application regression/browser suites are not required for new audit Markdown outside the application's content inputs; they were not run or claimed. Existing hosted quality workflow path filters omit `docs/product-learning/**`; absence of a new run is not a passed CI result.

## Handoff and stop condition

Review the report's conclusion, priority table and per-lesson classifications in the dedicated draft PR. The requested action is review of **PL.00.01 only**. No lesson rewriting, app code/design changes, ID/progress changes, roadmap implementation, Master Harness work, deployment or merge was performed. Owner learning progress and D01–D05 acceptance remain unchanged.

Do not advance automatically. Resume only with the owner's explicit next-checkpoint direction after review. Before future authorized edits, compare the then-current curriculum with this pinned baseline; do not reuse obsolete scores silently.
