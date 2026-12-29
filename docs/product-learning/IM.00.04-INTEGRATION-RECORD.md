# IM.00.04 integration record

28 December 2026. Branch `feat/im-00-04-educational-integration`, from `main` at `f79f1e1095a0cea06da16cc4038e4b983a481662`. Everything imported is **provisional, pending owner approval**.

## What came in

Source: `PL.00.04-thunderbolt-learning-handoff.zip`, 78 files, SHA-256 `f7c29ebe8ebdbc1041afe17d4f070be169063dee36fbad573f7c8965ea825bbf`. Every file, its hash and what happened to it are in [IM.00.04-IMPORT-MANIFEST.tsv](IM.00.04-IMPORT-MANIFEST.tsv).

| Material | Where |
| --- | --- |
| Eight standards and handoff documents | This folder |
| Four lessons, HTML artifact, interactive data, screenshots | [`reference-chapter/`](reference-chapter/README.md) |
| Teaching notes, technical verification, sources, proposed edits | [`verification/intro-chapter/`](verification/intro-chapter/TECHNICAL-VERIFICATION.md) |
| Recorded requests and three scripts | [`verification/intro-chapter/evidence/`](verification/intro-chapter/evidence/README.md) |
| Text part of the patch, six trial pictures | [`verification/intro-chapter/integration-trial/`](verification/intro-chapter/integration-trial/README.md) |
| Agent instructions | [`AGENTS.md`](../../AGENTS.md) and `CLAUDE.md` at the root |

### Changed on the way in

- **Four notes files** were corrected in Revision 02: proposed edits, technical verification, sources and the evidence README.
- **Status lines** in six standards now say "provisional" as well as "proposed".
- **`REFERENCE-CHAPTER.md`** now links to the lesson files. As delivered it gave only Hub IDs, which would have sent an agent to the old lessons.
- **`PL.00.04-INTEGRATION-HANDOFF.md`** has a note at the top saying what has happened since.
- **`AGENTS.md`** adds the provisional status and the project's existing rules on scope, feature freeze, owner-led work and public content.

### Not stored

- Two Thunderbolt marketing images. See [why](reference-chapter/README.md#withheld-images).
- Two trial pictures of lesson 1.1, and the full patch, because they contain one of those images.
- The three `hub-ready` files, because the text patch recreates them exactly.
- The package's own README, which this page and the handoff replace.

## Earlier pull requests

| PR | Result here | State on GitHub |
| --- | --- | --- |
| #19 | Not included. It changes Track C and the application | Open, untouched |
| #20, #21, #22 | Full commit history included by merging #22's head `a22d704` into this branch. The old standards and template are in [history](history/PL.00.03/LESSON-QUALITY-STANDARDS.md) | Open, untouched |
| #23, #24 | Lesson, diagram and review kept as [history](SUPERSESSION-PR-23-24.md). Test, workflow and manifest changes left out | Open, untouched |

If this branch is merged with a merge commit, GitHub will probably mark #20, #21 and #22 as merged, because `main` will then contain their commits. A squash merge would lose that history.

## Review before committing

| Check | Result |
| --- | --- |
| Secrets | No keys, tokens, passwords or private keys found in the text files. The only credential-like value is the script's dummy, `not-a-real-key` |
| Personal information | No email addresses, phone numbers, home folders or account details in the text files. All 15 full-size screenshots were looked at. They show invented data |
| Image metadata | None |
| Recorded requests | All 11 read by script. They hold invented messages and Thunderbolt's own instructions. The regional settings are Canadian and the times Eastern |
| Scripts | All three read. **None was run.** The recorder listens only on the local machine and writes only to the folder it's given. While it runs, a web page open on the same computer could send it requests, so stop it afterwards |
| HTML artifact | Script read. It has no network calls, inserts only its own fixed text, and stores answers in the reader's browser. It loads Google web fonts |
| Published site | The build doesn't read `docs/product-learning/`, so none of this reaches the Hub |

## Licensing

- **Undecided:** the marketing image. Needed before lesson 1.1 can go into the Hub.
- **Thunderbolt screenshots and prompt text** come from its community client, under MPL 2.0. Credit is in the [chapter's README](reference-chapter/README.md#credits). The [notice beside the captures](verification/intro-chapter/evidence/README.md#license-notice-for-the-captures) lists where the text comes from.
- **Teaching skills** were consulted, not copied, according to the register. QA.00.04 compared the documents with all six repositories and found no copied teaching text. It wouldn't have caught close paraphrase.
- **This repository has no license file.** Others can read it but have no stated permission to reuse it. That's the owner's choice to make.

## Technical claims

Checked again here against Thunderbolt's documents at `05c60e4`: synced data is always encrypted, an organization can hold a recovery key, connected MCP tools run without asking each time, outside agents ask before editing files or running commands, and long chats are considered for summarizing at 80% of the model's limit. The captured prompt lengths, word counts and tool counts match the verification notes.

Still open:

- Summarizing, encryption, tool permissions and outside agents are **documented, not observed**.
- No real AI model produced any answer in the chapter.
- Billing: three of four provider pages were checked on 29 December through a page reader. OpenAI's general billing page is still unread.
- [Seven wording corrections](verification/intro-chapter/PROPOSED-WORDING-EDITS.md) are proposed and not applied. The preserved lessons still contain the wording they would fix.
- The audit's V01 to V14 remain open where they apply.

## Validation of the first version

For commit `e420cd4`. See Revision 02 below for the current state.

| Check | Result |
| --- | --- |
| File integrity | 60 files identical to the package, 9 edited as described above, 9 withheld or not stored. None unaccounted for |
| Links and pictures in Markdown | 364 relative links checked, 12 of them pictures. None broken. Outside links weren't tested |
| HTML chapter | Opened offline in Chromium at 1280 and 390 pixels. All five views load with no script errors, missing pictures or sideways scrolling. One quiz answer tried |
| Finding the standards | All eight documents and all four lessons can be reached by following links from `CLAUDE.md`. QA.00.04 later ran two tests with other agents. Both found the standards |
| Hub checks | Lint, 39 of 39 unit tests, build (84 lessons) and dependency audit pass. Hosted checks also passed, including the browser tests |
| Effect on the Hub | Built output is byte-for-byte the same as `main` |
| Supplied patch | Applied only in a throwaway copy, where it matched the package's result files. Not applied here |

## Decisions for the owner

Replaced by [Decisions for the owner](IM.00.04-OWNER-DECISIONS.md) on 29 December 2026. Eight are proposed. None is approved.

## Revision 02

29 December 2026. The [QA.00.04 review](reviews/QA.00.04-REVIEW.md) of commit `e420cd4` returned **REVISE**, with six corrections for this branch. The scope it followed is in that commit's version of this record. The initial agent-discovery test is recorded in its appendix.

| ID | What was wrong | What changed |
| --- | --- | --- |
| R1 | Edits 1 and 2 were inaccurate, and two more were needed | [Seven edits](verification/intro-chapter/PROPOSED-WORDING-EDITS.md), each with its evidence |
| R2 | Notes left out what a server can read, which connections summarize, and the usage-reporting exception | [Technical verification](verification/intro-chapter/TECHNICAL-VERIFICATION.md) and [sources](verification/intro-chapter/SOURCES.md), including the billing pages |
| R3 | Three files still called the repository or its samples private | `learning/INSTRUCTOR_PROMPT.md`, `README.md` and D-001. A second "private" in the instructor prompt was fixed too |
| R4 | The lesson brief didn't say which branch holds the standards | [Lesson brief](AGENT-LESSON-BRIEF.md), "Read first" |
| R5 | No license notice beside the recorded requests | [Evidence README](verification/intro-chapter/evidence/README.md). The source of the text was traced |
| R6 | Three statements were too strong or too narrow | [Supersession](SUPERSESSION-PR-23-24.md), [quality standards](LESSON-QUALITY-STANDARDS.md), and this record. **Old completion marks carry over to 1.1, 1.2, 1.3 and 1.4, not only 1.3** |

Also done:

- **Companion notes:** one file for a single lesson, one folder for a chapter. The [template](LESSON-TEMPLATE.md#companion-notes) now says so, and the other documents point to it.
- **[Phase 1 plan](PL.00.04-PHASE-1-PLAN.md)** for corrections C1 to C6. Plan only.

The review is stored exactly as written. It didn't arrive as an attachment, so it was rebuilt from the text in the review's own chat, including the five changes made there before delivery. SHA-256: `29209a22fc0ce54178178fe138f202ab821ba5316c439302dd90ac8ed25448c1`. Compare it with the delivered file.

### Checked again for Revision 02

| Check | Result |
| --- | --- |
| Seven wording edits | Each checked against Thunderbolt's documents or source at `05c60e4`, or the providers' pages. Each original sentence is still in the preserved lessons, and no new sentence is |
| Preserved files | Reference chapter, stored patch and history unchanged since `e420cd4`. [Manifest](IM.00.04-IMPORT-MANIFEST.tsv) regenerated: 56 identical, 13 edited, 9 withheld or not stored |
| Links | 409 relative links checked, 12 of them pictures. None broken |
| Hub | Lint, 39 of 39 unit tests, build (84 lessons) and dependency audit pass. Built output is still identical to `main` |
| Browser tests | Not run locally. The hosted checks run them in Chromium and WebKit. See the pull request for the result |
| Not verified | OpenAI's general billing page. It couldn't be opened again on 29 December |

### Still open

- The owner's answers to all eight decisions, and the owner's study of the chapter
- A reassessment of this revision
- Safari on a real device, a real phone and a screen reader
- Thunderbolt in use with a real model, a server, syncing or an outside agent
