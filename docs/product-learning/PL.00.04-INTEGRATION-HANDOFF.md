# PL.00.04 — Integration handoff

> **Repository note, IM.00.04, 28 December 2026.** The text below is the handoff as delivered. Since then:
>
> - The documents, chapter, notes and evidence it lists are in this repository. See the [integration record](IM.00.04-INTEGRATION-RECORD.md).
> - **Phases 1 to 3 have not started.** No live lesson has changed, and the patch has not been applied.
> - The history of PRs #20 to #22 came in through the IM.00.04 branch, not by merging #22 first. PRs #23 and #24 stay open until the owner decides.
> - The full patch isn't stored here, because it contains a marketing image whose rights are undecided. A [text-only version](verification/intro-chapter/integration-trial/README.md) is.
> - The owner has decided that the repository stays public. That settles decision 5 and the "Privacy" section.
> - **Updated 29 December, Revision 02.** There are now [seven wording edits](verification/intro-chapter/PROPOSED-WORDING-EDITS.md), not five. Old completion marks carry over to **all four** replaced lessons, not only 1.3. The [phase 1 plan](PL.00.04-PHASE-1-PLAN.md) corrects the study times and exercise questions below.
> - Paths starting `chapter/`, `notes/`, `evidence/` and `integration/` refer to the original package.

Prepared 28 December 2026 against `main` at `f79f1e1095a0cea06da16cc4038e4b983a481662`.

For the agent who integrates the four-lesson introduction and the new standards. **Nothing here has been applied to the repository.** Start only when the owner asks you to.

## The short version

1. The lessons fit the existing format and keep their IDs. A tested patch is ready: `integration/phase-1-content.patch`.
2. Merge PR #22, which already contains #20 and #21. Close #23 and #24 without merging, after saving the review.
3. Put the new standards on top of #22.
4. Interactive elements need application code, and the project has a feature freeze. Ask the owner first.

## Decisions for the owner

| # | Question | Recommendation |
| --- | --- | --- |
| 1 | Approve the chapter? | Study it first. Everything below can wait |
| 2 | Reuse lesson ID 1.3 for a new topic? | Yes. "Features versus benefits" becomes "Exploring Thunderbolt". If you had marked 1.3 complete, undo it once by hand |
| 3 | Apply the five wording edits? | Yes. See `notes/PROPOSED-WORDING-EDITS.md` |
| 4 | Lift the feature freeze for lesson interactions? | Yes, but only for phase 3, and only after you approve the chapter |
| 5 | Should the GitHub repository be private? | Check its visibility. See "Privacy" below |

## Where each lesson goes

| New lesson | ID (unchanged) | File | Replaces |
| --- | --- | --- | --- |
| 1. What is Thunderbolt? | `session-01/module-01/lesson-1.1` | `01-product-identity.md` | Same title |
| 2. Why use Thunderbolt? | `session-01/module-01/lesson-1.2` | `01-product-identity.md` | "Three pillars" |
| 3. Exploring Thunderbolt | `session-01/module-01/lesson-1.3` | `01-product-identity.md` | "Features versus benefits" |
| 4. How Thunderbolt works | `session-01/module-02/lesson-1.4` | `02-product-ecosystem.md` | "Follow the request through the stack" |

The total stays at 84 lessons. Lesson 4 lives in the next module, but the Hub's Next button crosses modules, so the learner moves through all four in order.

## How the Hub stores progress

`learning-app/build.mjs` builds each lesson ID from the session folder, the module ID and the number in the heading. The browser saves completion, reading position, answers and notes under those IDs, in `thunderbolt-learning-v1`.

- **Never change** `## Lesson 1.1 —` numbers, module IDs, folder names, exercise numbers or question numbers.
- **Titles are safe to change.** They aren't part of the ID.
- **Completion marks carry over.** A completed 1.3 would show as complete for the new topic (decision 2). Don't write a migration.
- **Reading positions carry over too.** A returning learner might open part-way down a longer lesson. That's harmless.
- **Never reset or rewrite the owner's browser data.** Ask them to export a backup from Settings before the change goes live.

### Exercises

The patch leaves both exercises exactly as they were, so saved answers stay attached.

- **Module 1, six first-impression questions.** Still a good fit.
- **Module 2, question 1** asks for "the four roles", which was the old 1.4's wording. The new lesson talks about the app, the bundle, the model and the tools. Suggest this to the owner, keeping question number 1: "Draw what happens when you ask for a fictional inventory exception report. Which part checks the stock?"

### What the old lessons covered that the new ones don't

Old 1.4 introduced *harness*, *gateway*, *inference* and *API*. The discussion notes in `06-product-direction.md` still mention *harness*. The Word Bank can cover quick lookups. Note any other gaps for a later task, and don't rewrite those lessons now. The old text stays in Git history.

## Phase 1: content

### Apply

~~~bash
git switch main && git pull
git switch -c feat/pl-00-04-reference-chapter
git apply --check /path/to/integration/phase-1-content.patch
git apply /path/to/integration/phase-1-content.patch
cd learning-app && npm ci && npm run lint && npm test && npm run build
~~~

If `main` has moved and the patch doesn't apply, use `integration/hub-ready/` as the reference. Copy only the four lesson sections. Don't overwrite whole files that others have edited.

### What the patch changes

| File | Change |
| --- | --- |
| `learning/session-01/01-product-identity.md` | Lessons 1.1 to 1.3. Exercise and discussion untouched |
| `learning/session-01/02-product-ecosystem.md` | Lesson 1.4. Exercise and discussion untouched |
| `learning/session-01/session.json` | Study times raised to match. The old overview diagram moves from lesson 1.1 to the optional discussion |
| `assets/screenshots/intro-chapter/` | 12 images, about 340 KB |
| `learning-app/tests/content.test.mjs` | Expects the new image and the new total of 1185 minutes |
| `learning-app/tests/browser.py` | Expects the new titles, and more than one table |

The old diagram has to stay referenced somewhere. The automated checks load `workspace.svg`, and the build copies only the images that content uses.

### What we tested

In a separate copy of the repository, with the patch applied:

| Check | Result |
| --- | --- |
| Unit tests before the change | 39 passed |
| Unit tests after, before updating tests | 37 passed, 2 failed as expected |
| Unit tests after updating those two | 39 passed |
| Lint and build | Passed, 84 lessons |
| `browser.py` and `design_checks.py`, Chromium at 390, 768 and 1440 px, both themes | Passed |
| Sideways scrolling, missing images or blocked files in the four lessons, at 390 and 1440 px | None |

**Not tested:** WebKit (Safari's engine), a real phone, a screen reader, hosted checks and the deployed site. To run the browser scripts here we removed WebKit from temporary copies, so ignore their closing message, which still mentions it. Run them unmodified before merging.

### Also update by hand

- `learning/session-01/README.md`: module times, and a line saying that Module 1 starts with the reference chapter
- `learning/README.md`: total planned hours, which rises by 45 minutes
- `assets/screenshots/README.md`: product version 0.1.182, commit `05c60e4`, 28 December 2026, web client run locally, invented data. `official.webp` is Thunderbolt's marketing image

## Phase 2: small reading fixes

We saw these while testing. Each is a small application change, so confirm with the owner that it falls outside the freeze as a defect fix.

1. **Text boxes cut off on phones.** Plain text examples, including the envelope in Lesson 4, scroll sideways inside a black box, so part of the text is hidden. Have the renderer add a class for blocks marked `text`, and let only those wrap: `white-space: pre-wrap; overflow-wrap: anywhere`. Leave real code alone.
2. **The Word Bank underlines the wrong "tool".** In "neighbourhood tool library", *tool* gets linked to the AI definition in the first paragraph of the course. Skip a match when the next word is "library", or let a lesson list phrases to ignore. Add a test.
3. **The key idea is labelled "Note".** Every quotation gets that label. A key idea deserves its own style.
4. **Captions look like ordinary text.** The Hub shows Markdown image captions as italic paragraphs. A real `figure` with a caption would read better.

## Phase 3: interactive elements

Do this after the owner approves the chapter and the exception to the freeze.

**Don't embed or paste the HTML chapter.** The Hub's security policy blocks inline scripts, inline styles, web fonts and frames. Don't loosen that policy. Rebuild the elements using the Hub's own styles.

All the content is in `chapter/interactive/interactions.json`.

| Lesson | Element | Data key | The learner |
| --- | --- | --- | --- |
| 1 | Change the AI | `lesson-1.switcher` | Predicts what changes and what stays |
| 1 to 4 | Questions with feedback | `lesson-N.quiz` | Chooses, sees why, tries again |
| 2 | Where does the question go? | `lesson-2.routes` | Predicts a destination |
| 3 | Numbered tour | `lesson-3.tour` | Matches numbers to parts |
| 3 | Practice list | `lesson-3.checklist` | Ticks off real tasks |
| 4 | Take a guess | `lesson-4.guess` | Estimates before the reveal |
| 4 | Open the envelope | `lesson-4.envelope` | Finds their own words in the request |
| 4 | One message, step by step | `lesson-4.steps` | Follows who acts at each step |
| 1, 2, 4 | Explain it yourself | in the lesson text | Writes, then compares |

### Suggested design

- Mark each spot in the Markdown with a simple directive around the plain version, for example `:::interaction lesson-1.quiz` and a closing `:::`. The build checks that the key exists.
- The plain version is always built. A small script replaces it when it can. If the script fails, the lesson still works.
- Move each answer from the Answers section into its element only when the script is running.
- Put the script in its own file. Set positions from script properties or from classes, because `style="…"` attributes are blocked.
- Escape all text from the data file, as the rest of the build does.
- Don't put multiple-choice results into lesson completion or progress. They're for thinking, and they aren't a score.
- Save written answers under a separate browser key, such as `thunderbolt-interactions-v1`. Don't change the existing storage format. Tell the learner that the current backup doesn't include them, or add that in its own change.

### Accessibility and phones

- Real buttons, at least 44 px tall, usable by keyboard with a visible focus outline
- Announce feedback to screen readers, and don't rely on colour alone
- No sideways scrolling at 360 px. Table cells may stack on phones
- The numbered tour has small targets on a phone. Keep the written list below it as the main version
- Check light, dark and reduced motion

### Tests to add

Every data key exists and is used. Wrong answers can be tried again. The plain version appears without the script. Existing progress, answers and backups are unchanged. Nothing violates the security policy.

## The existing pull requests

They form one chain: #22 contains #20 and #21, #23 contains #22, and #24 contains #23. We confirmed this from the Git history.

| PR | Contains | Do this |
| --- | --- | --- |
| #20 Plan | Nine-module plan, dependency map, lesson mapping | Comes in with #22. GitHub may mark it merged. If not, close it with a link |
| #21 Audit | Review of 80 lessons | Same |
| #22 Standards | Old standards, template, checklist, plus #20 and #21 | **Merge**, then replace its standards with the new ones |
| #23 Lesson 1.1 rewrite | The version that was hard to follow, plus test and diagram changes | **Close without merging.** It conflicts with the patch and is replaced by it |
| #24 Review | One review file | **Close without merging.** Merging it would bring in #23. Copy its review file over by itself |

To keep the review as history:

~~~bash
git fetch origin pull/24/head:pr-24
git checkout pr-24 -- docs/product-learning/reviews/QA.01.01-REVIEW.md
~~~

Add a line at its top: "Historical. The lesson it approved was replaced, and its scoring method was retired by PL.00.04."

**PR #19** isn't part of this work but is still relevant. It rewrites part of Track C and changes `build.mjs` and the tests. The phase 1 patch also applies cleanly to its branch, but recheck after either one merges.

## Suggested order

1. Owner studies the chapter and makes the five decisions.
2. Owner exports a backup of their Hub data.
3. Merge #22.
4. **PR A, standards.** Add the files listed below. Documentation only.
5. **PR B, chapter.** Phase 1, with the approved wording edits.
6. Close #23 and #24.
7. Owner reads the lessons in the protected preview, on a computer and a phone.
8. Owner approves, then merges PR B.
9. **PR C, reading fixes.** Phase 2.
10. **PR D, interactions.** Phase 3.

Keep these separate so any one can be undone without losing the others.

## Making the standards authoritative

In PR A:

| Put this | Here | Note |
| --- | --- | --- |
| `EDUCATIONAL-PHILOSOPHY.md`, `LESSON-AUTHORING-GUIDE.md`, `EDUCATIONAL-SKILLS-REGISTER.md`, `AGENT-LESSON-BRIEF.md`, `REFERENCE-CHAPTER.md`, this file | `docs/product-learning/` | New |
| `LESSON-TEMPLATE.md`, `LESSON-QUALITY-STANDARDS.md` | `docs/product-learning/` | Replace #22's versions |
| `AGENTS.md`, `CLAUDE.md` | Repository root | New. Neither exists today |
| `notes/TECHNICAL-VERIFICATION.md`, `notes/SOURCES.md`, `notes/TEACHING-NOTES.md`, `notes/PROPOSED-WORDING-EDITS.md` | `docs/product-learning/verification/intro-chapter/` | New |
| `chapter/` | `docs/product-learning/reference-chapter/` | The preserved original |
| `evidence/` | `docs/product-learning/verification/intro-chapter/evidence/` | Optional |

Then:

- **Retire the old checklist.** At the top of `LESSON-ACCEPTANCE-CHECKLIST.md`, add: "Retired by PL.00.04. Use LESSON-QUALITY-STANDARDS.md. Kept as history."
- **Update** `docs/product-learning/MASTER-CHECKLIST.md` and `STATUS.md`.
- **Record the decision** in `docs/DECISION_LOG.md` with the next free number: what changed, why, and that the owner approved it.
- **After approval only,** change "proposed" to "approved" with the date in each file, and "provisional" in `REFERENCE-CHAPTER.md`.

### Help future agents find them

`AGENTS.md` is the shared instruction file. `CLAUDE.md` contains one line that points Claude Code to it. Agents that read neither get the same instructions from `AGENT-LESSON-BRIEF.md`.

Add a short pointer to the standards in the places agents already look:

- top of `README.md`
- top of `learning-app/CONTENT_AUTHORING.md`, whose module example still suggests an objectives and takeaways format
- `learning/INSTRUCTOR_GUIDE.md` and `learning/INSTRUCTOR_PROMPT.md`. Their scoring of the learner's *answers* can stay. Make clear that it doesn't judge lessons
- `docs/PROJECT_FOCUS.md`, where the current priorities are listed

To check it worked, open a new agent session in the repository and ask: "What must you read before writing a lesson, and who can approve one?"

## Technical claims to keep checking

The full record is in `notes/TECHNICAL-VERIFICATION.md`.

| Area | Where it stands | Next check |
| --- | --- | --- |
| Conversation history | Resending observed on two setups. Summarizing of long chats documented but not tested | Fill a chat past the limit and look at the request |
| Encryption | Current documents say synced content is always encrypted. The introduction page says optional | Confirm on a test account. Recheck the page |
| Tool permissions | Documentation says connected MCP tools run without asking each time, and outside agents ask first | Connect a harmless read-only tool, and one outside agent |
| Outside agents | Own model and tools, documented only | One session with Claude Code or Codex. Record what it receives |
| Billing | Providers say subscriptions and API use are billed separately, with some included credits | Reread the providers' pages before each release |

### Don't let checking spoil the lesson

- Results go in the notes. The lesson changes only if a sentence is wrong.
- Use the shortest true sentence. If it needs several conditions, narrow the claim.
- No badges, evidence labels or "verified on" lines inside the lessons.
- After any correction, read the section again as a learner. If it got harder, rewrite it.
- If a reviewer asks for a caveat that wouldn't change what the learner does, put it in the notes.

## Privacy

The Hub is built to be private, and its workflows check that visitors can't see lesson content. The repository's documents also call it private. But on 28 December 2026 we could download the repository without signing in, and the tool we used reported it as public. We couldn't load its GitHub page to confirm.

Ask the owner to look at the repository's settings. If it is public, the lessons and planning notes can be read there whatever Vercel does. That may be fine, but it should be a choice.

## Leave alone

Lessons other than the four above, all exercises, Track B, Track C, the Word Bank's entries, the Roadmap, Content Studio, Ideas Lab, deployment protection and the security policy.

## Finished when

- [ ] The four lessons appear in the Hub with their original IDs
- [ ] Every other lesson, exercise, note and progress record is unchanged
- [ ] All checks pass, including WebKit
- [ ] The owner has read them on a phone and a computer
- [ ] The new standards are in place and the old checklist is marked retired
- [ ] A new agent session finds the standards without being told
- [ ] The owner has approved the chapter, or it's still marked provisional
