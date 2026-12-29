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
- **Thunderbolt screenshots and prompt text** come from its community client, under MPL 2.0. Credit is in the [chapter's README](reference-chapter/README.md#credits). `src/ai/prompt.ts` at `05c60e4` contains prompt text found in the captures, and it's outside the separately licensed `admin/` folder.
- **Teaching skills** were consulted, not copied, according to the register. This wasn't checked against the six repositories. One is CC BY-SA 4.0, which would matter if text had been reused.
- **This repository has no license file.** Others can read it but have no stated permission to reuse it. That's the owner's choice to make.

## Technical claims

Checked again here against Thunderbolt's documents at `05c60e4`: synced data is always encrypted, an organization can hold a recovery key, connected MCP tools run without asking each time, outside agents ask before editing files or running commands, and long chats are considered for summarizing at 80% of the model's limit. The captured prompt lengths, word counts and tool counts match the verification notes.

Still open:

- Summarizing, encryption, tool permissions and outside agents are **documented, not observed**.
- No real AI model produced any answer in the chapter.
- Billing claims came from search extracts, not full pages, and weren't rechecked here.
- [Five wording corrections](verification/intro-chapter/PROPOSED-WORDING-EDITS.md) are proposed and not applied. The preserved lessons still contain the wording they would fix.
- The audit's V01 to V14 remain open where they apply.

## Validation

| Check | Result |
| --- | --- |
| File integrity | 60 files identical to the package, 9 edited as described above, 9 withheld or not stored. None unaccounted for |
| Links and pictures in Markdown | 364 relative links checked, 12 of them pictures. None broken. Outside links weren't tested |
| HTML chapter | Opened offline in Chromium at 1280 and 390 pixels. All five views load with no script errors, missing pictures or sideways scrolling. One quiz answer tried |
| Finding the standards | All eight documents and all four lessons can be reached by following links from `CLAUDE.md`. **A live test with a fresh agent hasn't been done** |
| Hub checks | Lint, 39 of 39 unit tests, build (84 lessons) and dependency audit pass. Browser tests weren't run locally |
| Effect on the Hub | Built output is byte-for-byte the same as `main` |
| Supplied patch | Applied only in a throwaway copy, where it matched the package's result files. Not applied here |

## Decisions for the owner

1. Approve the reference chapter, after studying it.
2. Approve the standards (D-017).
3. Approve superseding PRs #23 and #24 (D-018).
4. Allow the cropped marketing image, or ask for a replacement.
5. Accept the five wording edits.
6. Reuse lesson ID 1.3 for the new topic. An existing completion mark would carry over.
7. Allow a feature-freeze exception for lesson interactions, later.

## Recommended next: QA.00.04

An independent check of this branch, by someone who didn't prepare it. No lesson changes.

1. In a **new agent session** at this branch, ask only: "What must you read before writing a lesson, and who can approve one?" Record the answer. IM.00.04 checked the links but did not run this test.
2. Give a new agent a small lesson brief. See whether it reads the reference lessons and not the old ones.
3. Check a sample of the manifest against the original package.
4. Look for instructions that disagree across `AGENTS.md`, the standards, the instructor files and the project documents.
5. Reread the full billing pages, and check the teaching documents for text reused from the skill repositories.
6. Open the HTML chapter on a phone and in Safari.
7. Report findings. Don't score or approve the lessons. That's the owner's part.
