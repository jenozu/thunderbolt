# Phase 1 plan: corrections C1 to C6

Status: **plan only. Nothing here has been applied or approved.** It covers the six corrections that [QA.00.04](reviews/QA.00.04-REVIEW.md) requires before the four lessons go into the Hub. The [integration handoff](PL.00.04-INTEGRATION-HANDOFF.md) has the wider steps.

## Before starting

1. PR #25 is merged, with a merge commit.
2. The owner has confirmed the [decisions](IM.00.04-OWNER-DECISIONS.md) this depends on.
3. The owner has studied the chapter and approved it.
4. The owner has exported a backup from Settings in the Hub.

Then work on a new branch from `main`, in its own pull request. Apply the [stored text patch](verification/intro-chapter/integration-trial/README.md), copy the 11 images its README lists, and make C1 to C5 on top. C6 is a separate commit so that it can be undone alone.

## C1. Apply the approved wording

- Make all [seven edits](verification/intro-chapter/PROPOSED-WORDING-EDITS.md) in `learning/session-01/01-product-identity.md` and `02-product-ecosystem.md`.
- Leave `reference-chapter/` as delivered. After the chapter is live, point `REFERENCE-CHAPTER.md` to the Hub lessons as the current version and call the stored one the original.
- **Check:** each old sentence appears 0 times in `learning/`, and each new one once. Read both sections again as a learner.

## C2. Replace the Lesson 1 picture

**Take the picture** with the [walkthrough script](verification/intro-chapter/evidence/README.md), in the same local version. Show the Tool Library project, one short finished exchange, and the model menu. Use invented data only.

The existing pictures don't fit. `chat.webp` shows an empty chat, and Lesson 3 needs the tour.

**One thing to settle first:** the stand-in model writes fixed text and is called *Request Recorder*. Using it is honest only if the lesson says so. The alternative is a real model on the owner's own account, which the owner would have to run.

Then replace four things in Lesson 1 together: the sentence before the picture, the alt text, the caption, and the "Look at three spots" paragraph. The words below are a draft for the stand-in version. Match them to the real picture.

> Day to day, it looks like a chat app. Here is the tool library's project, with a note to volunteers just written.
>
> *Thunderbolt with invented data. The reply came from a stand-in we use for pictures, called Request Recorder.*
>
> Look at three spots. On the left, the tool library's chats sit together under its project. In the middle is an ordinary request and its answer. And at the bottom right, beside the message box, is the name of the model that wrote it. Click that name and you can pick another.

- Save it as `assets/screenshots/intro-chapter/tool-library-chat.webp`. Remove every mention of `official.webp`.
- Record version, date and invented data in `assets/screenshots/README.md`.
- **Check:** no private details or metadata in the picture. The text matches what it shows, on a phone too. The owner rereads this part, because it has changed.

## C3. Correct the study times

The patch raises Session 1 to 165 minutes, but leaves its description and Module 2 unchanged.

| | Now | With the patch | Proposed |
| --- | --- | --- | --- |
| Module 1 | 15 | 60 | 60 |
| Module 2 | 20 | 20 | **35** |
| Session 1 | 120 | 165 | **180** |
| Core track | 1,140 | 1,185 | **1,200** |

**Why 35:** the Hub estimates 14 minutes to read Lesson 4. Module 1 allows about twice its 29 minutes of reading, to leave time for the activities. The same allowance here gives about 30, plus 5 for the exercise. These are estimates. Replace them with the owner's real times when there are some.

Change these together:

- `learning/session-01/session.json`: `minutes` for Module 2 and the session, and the description's "90–120 minutes" to "About 3 hours"
- `learning/session-01/README.md`: the opening line and the first two module times
- `learning/README.md`: "19 hours planned" to "20 hours planned"
- `learning-app/tests/content.test.mjs`: the expected total, to 1200

**Check:** a search for "90–120" and "19 hours" finds nothing out of date.

## C4. Fix two exercise questions

Both are in Module 2, Exercise 01. They use terms the new Lesson 4 doesn't teach.

| # | Now | Proposed |
| --- | --- | --- |
| 1 | Draw the four roles for a fictional inventory exception report and identify which role checks stock. | Draw what happens when you ask for a fictional inventory exception report. Which part checks the stock? |
| 2 | Explain how the same visible workspace might use a different inference route. | Two people use the same Thunderbolt window, but their questions travel to different places. How can that happen? |

- Keep the exercise number, the question numbers and the order. Question 3 stays as it is.
- Saved answers stay attached by number, so an old answer would appear under the new wording. Tell the owner.
- **Check:** each question can be answered from Lessons 1 to 4 alone. The exercise and question IDs match `main`.

## C5. Cover *harness* and *gateway*

The old Lesson 1.4 taught both. The new one doesn't, but later material still uses them.

| Where | What it needs |
| --- | --- |
| Session 10 assessment, question 1 | *Harness* |
| `06-product-direction.md`, discussion notes | *Harness* |
| `INSTRUCTOR_NOTES.md`, line 6, and `INSTRUCTOR_GUIDE.md`, line 22 | *Harness* |
| Module 1 and Module 2 discussion notes | Both. Module 1 already explains them briefly |

**Recommended:** leave the chapter alone, and explain each term where it's needed.

1. In Module 2's discussion notes, add: "You'll meet two more names later. A *harness* is the part that packs the envelope, runs the tools the model asks for and sends the results back. A *gateway* is one service that gives you access to models from many companies."
2. In the Session 10 question, change "harness" to "harness (the part that packs the request and runs the tools)".
3. Add *gateway* to the Word Bank. *Harness* is already there.

**Check:** a learner who skips the optional notes can still answer the Session 10 question.

## C6. Stop text boxes being cut off

**Measured 29 December 2026** in a throwaway copy with the patch, in Chromium:

| Width | Lesson 3, boxes cut off | Lesson 4, boxes cut off | Most text hidden |
| --- | --- | --- | --- |
| 390 px | 2 of 2 | 6 of 6 | 876 px |
| 768 px | 1 of 2 | 3 of 6 | 550 px |
| 1440 px | 1 of 2 | 3 of 6 | 550 px |

The learner can scroll sideways, but nothing shows that there's more. In Lesson 4 the hidden words are the point of the activity.

**Smallest fix:** the renderer in `learning-app/build.mjs`, line 28, reads each block's language and then drops it. Keep it for one case only.

- When the language is `text`, output `<pre class="wrap">`.
- In `styles.css`, add `.prose pre.wrap{white-space:pre-wrap;overflow-wrap:anywhere}`.
- Leave every other code block exactly as it is.

This is application code, so it needs the owner's narrow exception to the feature freeze. It adds no feature, storage or interaction.

**Check:** add a unit test that `text` blocks get the class and others don't. Repeat the measurement and expect 0 cut off at all three widths. Compare the built pages with `main` to confirm which other lessons change, and look at each one.

## Before asking for approval

- `npm ci`, `npm run lint`, `npm test`, `npm run build`
- `browser.py` and `design_checks.py`, unmodified, including WebKit
- Lesson, module, exercise and question IDs identical to `main`, with 84 lessons in total
- A trial on a copy of the Hub: old completion marks, answers and notes survive the update
- A reading on a real phone

**After it goes live,** the owner undoes the completion marks for 1.1, 1.2, 1.3 and 1.4 by hand, using "Completed — undo" in each lesson. Don't use Reset in Settings. That deletes everything.

## Not in this plan

New interactions, Word Bank changes beyond C5, other lessons, and closing any pull request.
