# Proposed supersession of PRs #23 and #24

Status: **proposed, pending owner approval** (D-018). Both pull requests are open and unmerged. IM.00.04 did not change, close or comment on them.

| PR | Head | What it holds | Kept here as |
| --- | --- | --- | --- |
| #23, LS.01.01 | `8622fcdf2d29a9f36204cd905f43b3a9e80c9f7c` | A rewrite of Lesson 1.1, a new diagram, and matching test changes | [Lesson text](history/LS.01.01/LESSON-1.1-REVISION-02.md) and [diagram](history/LS.01.01/product-identity-route.svg) |
| #24, QA.01.01 | `cefaf2b2088f50be6eab05d209b7a0d8cbef27d5` | An independent review that scored the rewrite 14, then 16, out of 18 | [Review](reviews/QA.01.01-REVIEW.md) |

## Why

The rewrite met the rubric in force at the time. PL.00.04 reports that the owner then found it more confusing than the version it replaced, and the review itself says that no learner was tested. The rubric had no question about whether a beginner understood.

The proposal replaces the lesson with Lesson 1 of the [reference chapter](REFERENCE-CHAPTER.md), and the score with [two gates](LESSON-QUALITY-STANDARDS.md).

## What isn't carried over

The changes in #23 to the session manifest, tests and workflow. They only make sense with that lesson, and they conflict with the PL.00.04 patch. They remain on the branch `feat/pl-01-01-product-identity`.

## If the owner agrees

1. Approve the standards and the chapter.
2. Close #23 and #24 without merging, with a link to this page. Merging #24 would bring in #23.
3. Keep both branches.

## If the owner disagrees

Nothing has been lost. Both pull requests can continue, and the earlier standards are in [history](history/PL.00.03/LESSON-QUALITY-STANDARDS.md).
