# QA.00.04 — Independent review of the educational integration

**Verdict: REVISE.** The import is sound and changes nothing in the live Learning Hub. Six documentation corrections (R1 to R6) should be made on the branch before it merges. The four-lesson chapter isn't ready to implement: it has two privacy statements to fix and is waiting on owner decisions.

| | |
| --- | --- |
| Date | 29 December 2026 (America/Toronto) |
| Branch and commit | `feat/im-00-04-educational-integration` at `e420cd40df199df0d616a82118b73835bb4ef31e`, confirmed against GitHub at the start and end of the review |
| Base | `main` at `f79f1e1095a0cea06da16cc4038e4b983a481662`. It hasn't moved |
| Pull request | #25, open and in draft when read on 29 December |
| Scope | [Integration record](../IM.00.04-INTEGRATION-RECORD.md), "Recommended next: QA.00.04", plus the coordinator's ten items |
| Not done by this review | No lesson changed, scored or approved. Nothing merged, closed, pushed or deployed |

**Independence.** This session didn't prepare the branch. The reviewer is an AI, and the integration commits are also credited to Claude, so shared blind spots are possible. This isn't a human review, and it can't pass Gate 1.

**How findings are labelled**

- **Verified:** checked directly in this review.
- **Documented:** read in Thunderbolt's documents or source at commit `05c60e4`. Not seen running.
- **Reported:** stated by an earlier agent and not repeated here.
- **Not performed:** nobody should assume a result.

## Summary

| # | Area | Result |
| --- | --- | --- |
| 1 | Standards and instructions | Sound. Three small conflicts (R3, R4, R6) |
| 2 | Imported materials | Pass, as far as the repository allows. The original package wasn't available |
| 3 | Reference chapter preservation | Pass, with one image replaced by a labelled placeholder |
| 4 | Earlier plans and PRs #19 to #24 | Pass. One statement needs a caveat (R6) |
| 5 | Technical accuracy | Mostly accurate. Three proposed edits are right, two need rewording, and two more are needed (R1, R2) |
| 6 | Licensing, privacy, security | No exposure found. One license notice to add (R5) and one image decision |
| 7 | Lesson identity and progress | Pass. Old completion marks carry over to all replaced lessons, not only 1.3 |
| 8 | Unrelated functionality | Pass. The built Hub is identical to `main` |
| 9 | Owner decisions | Seven, with recommendations below |
| 10 | Readiness to implement the chapter | Not ready |

## Required corrections

### On this branch, before merging

| ID | Correction | Where |
| --- | --- | --- |
| R1 | Reword proposed edits 1 and 2, and add edits 6 and 7. Wording is in section 5 | `verification/intro-chapter/PROPOSED-WORDING-EDITS.md` |
| R2 | Record that a Thunderbolt server can read messages it passes on, that automatic summarizing depends on the connection, and that usage events have an exception. Update the billing entry with the pages checked in section 5 | `verification/intro-chapter/TECHNICAL-VERIFICATION.md`, `SOURCES.md` |
| R3 | Remove "private" from "Read the private jenozu/thunderbolt repository". Mark D-001's privacy part as replaced by D-019. Reword "Keep samples private" in the README, or confirm what it still means now that the repository is public | `learning/INSTRUCTOR_PROMPT.md:4`, `docs/DECISION_LOG.md` (D-001), `README.md:32` |
| R4 | Say which branch holds the standards. The brief sends agents to the repository's front page, where these files don't exist until this branch merges | `AGENT-LESSON-BRIEF.md:32` |
| R5 | Add a license notice beside the recorded requests. They reproduce long passages of Thunderbolt's prompt text. The current README says only that this is open-source code | `verification/intro-chapter/evidence/README.md` |
| R6 | Fix three small statements. (a) "Both pull requests can continue" needs a note that #24 would conflict with the review copy stored here. (b) "Why the old rubric was retired" should say "is proposed for retirement". (c) The integration record names only 1.3 for carried-over completion; 1.1, 1.2 and 1.4 are affected too | `SUPERSESSION-PR-23-24.md`, `LESSON-QUALITY-STANDARDS.md:119`, `IM.00.04-INTEGRATION-RECORD.md:92` |

### Before the chapter goes into the Hub

| ID | Correction |
| --- | --- |
| C1 | Apply the approved wording edits, including 6 and 7 |
| C2 | Settle the Lesson 1 picture, then match its alt text, caption and "Look at three spots" paragraph to whatever is shown |
| C3 | Fix study times. The patch raises Session 1 to 165 minutes but leaves its description at "90–120 minutes", and leaves Module 2 at 20 minutes although the new Lesson 4 is about 2,500 words against 425 for the whole current module file |
| C4 | Reword Module 2, question 1, or teach what it asks. It wants "the four roles", which the new Lesson 4 doesn't list. Keep question number 1. Question 2 uses "inference route", also no longer introduced there |
| C5 | Cover *harness* and *gateway* somewhere. The Module 1 and Module 6 discussion notes, `INSTRUCTOR_NOTES.md:6` and the Session 10 assessment still rely on *harness* |
| C6 | Plan the fix for cut-off text boxes. They're cut off on wide screens too, not only on phones |

## 1. Standards and instructions

**Verified**

- `CLAUDE.md` points to `AGENTS.md`. `AGENTS.md`, the folder README and the lesson brief give the same reading order.
- Every standard says it's provisional. D-017 matches: no lesson may be approved under either method until the owner decides.
- Only the owner can approve (`AGENTS.md:22`, `LESSON-QUALITY-STANDARDS.md:100`). The old 14/18 checklist is marked as not for use, and its PL.01.01 assignment is marked historical.
- The instructor guide, instructor prompt and content-authoring file now begin with a pointer to `AGENTS.md`.
- 397 relative Markdown links checked across `docs/`, `README.md`, `AGENTS.md` and `CLAUDE.md`. None broken.

**Fresh-agent brief test: passed, with a limit.** A new agent, started by this session, was given a separate copy of the branch and a small brief: plan a lesson on skills, following whatever the repository asks. It wasn't told which files to read.

- It reported opening `AGENTS.md` first, then all four standards in order, then all four reference lessons, before any older lesson.
- It opened two existing lessons on the same topic later, to look for overlap, and flagged that overlap for the owner.
- It called its work Draft and said only the owner can approve it.
- **Limit:** the file list is the agent's own report. File access records couldn't confirm it.

**Conflicts:** R3, R4 and R6. The template also asks for one notes file per lesson, while the reference chapter uses one folder for all four. That's harmless, but choose one pattern before the next lesson.

## 2. Imported materials

**Verified**

- The manifest lists 78 package files: 60 identical, 9 edited, 9 withheld or not stored.
- All 60 "identical" files match their recorded SHA-256. All 9 "edited" files differ, as declared. No listed file is missing.
- Two files in the imported folders aren't in the manifest. Both are READMEs written during integration.
- Applying the stored text patch to a throwaway copy reproduced all three `hub-ready` files exactly, matching the package hashes. So leaving them out lost nothing.

**Not performed:** comparison with the original ZIP. This review didn't have it, so the manifest's hashes are themselves **reported**. The owner can close this by running `sha256sum` on the package and comparing it with the value in the integration record.

## 3. Reference chapter and interactive assets

**Verified**

- The four lessons, `index.html`, `interactions.json`, the cover diagram and 12 of 13 page images match the manifest.
- The HTML chapter was opened offline in Chrome at 1280 and 390 pixels. All five views loaded with no script errors, missing pictures or sideways scrolling, and 63 buttons were clicked at each width.
- The page tries to load Google web fonts and contacts nothing else.

**Gap that affects the owner's study.** `official.webp` is a placeholder. Lesson 1 still asks the learner to "Look at three spots" in the missing picture. Studying Lesson 1 from the repository would be an unfair test of it. Use the original package, or settle decision 4 first.

**Not performed:** Safari, a real phone, a screen reader. WebKit couldn't be installed here.

## 4. Earlier planning and pull requests

| PR | Verified from Git | Assessment |
| --- | --- | --- |
| #19 | Not in this branch or `main`. Merges cleanly with the branch, and the chapter patch applies cleanly on top of it | Correctly left out. Recheck after either merges |
| #20, #21, #22 | All commits are in this branch | Correctly preserved. The old standards and template differ from #22 only by a history note and adjusted links |
| #23 | Not in this branch. Lesson text and diagram kept; only one link was adjusted | Correctly preserved. The chapter patch does **not** apply on top of it, so the two can't both go ahead |
| #24 | Not in this branch. Review kept with a history note | Correctly preserved. Merging it later would conflict on that file |

- The nine-module plan, the 84-lesson mapping and decisions A01 to A06 remain, and are marked as still current.
- The chapter fits A01 and A02: it teaches the request path through one example before naming protocols, and keeps core 1.1 as the first introduction.
- The audit's open questions V01 to V14 stay open where they apply.
- Use a merge commit. A squash would drop the history of #20 to #22.

**Not verified:** the open or closed state of #19 to #24. GitHub's list page couldn't be read. None of them is in `main`.

## 5. Technical accuracy

Checked against Thunderbolt `05c60e4`, version 0.1.182. Upstream has two later commits, both limited to build automation, so nothing relevant has changed.

### The recorded requests support Lesson 4

**Verified** in all 11 captures: 13,756 characters and 2,167 words of instructions, 12 tools, a 67-character message, project instructions included word for word, and the skill's full text absent at first and present after the tool call. The follow-up resent the conversation. The quoted excerpts match. The recordings themselves are **reported**; the scripts weren't rerun.

### The five proposed wording edits

| Edit | Result | Reason |
| --- | --- | --- |
| 1. Long chats | **Reword** | Summarizing exists, but not on every connection. In the source, a custom connection with no key isn't eligible, and that's exactly the Ollama setup Lesson 3 teaches |
| 2. What the server can read | **Reword** | True of the stored copy only. See edit 6 |
| 3. Recovery key | Accept | The documents describe an optional key, held by the organization and off by default, that can decrypt an account |
| 4. Outside agents | Accept | The memory guide says a moved chat takes its earlier messages with it, including anything repeated from memory |
| 5. Included key usage | Accept | Both companies' pages now describe monthly API credits on some plans |

**Edit 1, suggested:** Every turn resends all the turns before it. (With many cloud models, Thunderbolt can swap the oldest part of a very long chat for a summary so that it still fits.)

**Edit 2, suggested:** …they're scrambled before they leave, so the server storing that copy can't read what you wrote.

### Two further edits needed

**Edit 6. The server can read messages it passes on (Lesson 4, "Browser, signed in").** This is the most important finding.

- The lesson says the message passes through your Thunderbolt server, which doesn't store your key. It doesn't say the server can see the message.
- Thunderbolt's security page says an operator can see prompts, replies and attachments in transit when the server relays them. That covers the signed-in web app, and the desktop app with Use Cloud Proxy on. Private models are the exception.
- With Lesson 2's "the server… can't read them", a learner could reasonably conclude the opposite. Our own standards treat misleading someone about safety as a stop condition.

> **Suggested addition:** Whoever runs that server could read your message on its way through, unless you're using a model marked Private.

**Edit 7. Usage reporting (Lesson 2, "What isn't there yet").** The lesson says events "never include what you typed". The security page lists an exception: the name you type for a custom model. Error reports can also contain a web address.

> **Suggested:** The documentation says these never include your messages or the replies.

### Other claims checked

**Documented and accurate:** connected tools run without asking each time; outside agents ask before edits and commands; outside agents get skills and project instructions but not memory or your connections; keys don't sync; search matches words only; projects hold no shared files; syncing is a preview; there's no message editing; phone apps aren't in public stores; the three roadmap items are listed for early 2027.

**Optional, for the notes only:**

- "Keys never copy between devices" is true of syncing. A data export does carry them.
- Saved memory is on by default, so "available, if you allow it" could read "unless you turn it off".
- The verification notes list the introduction page as the source that calls encryption optional. The Chat and Projects guides use similar wording.

### Billing

Three of the four provider pages were checked on 29 December through a page reader that returns a summary, not the raw text. OpenAI's general billing page couldn't be opened.

- [OpenAI's credits page](https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions): eligible Pro and Business plans. Plus isn't included.
- [Anthropic's credits page](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans): Max, Ultra and Team. Pro isn't included.
- [Anthropic's billing page](https://support.claude.com/en/articles/9876003-why-is-claude-api-usage-billed-separately-from-my-paid-claude-plan): API use is billed separately from paid plans.

Both credits must be claimed and linked first, so "check yours" is good advice. Recheck within 30 days of publishing, as the standards require.

**Not performed:** running Thunderbolt, a real AI model, syncing between devices, a live MCP server, an outside agent, or automatic summarizing.

## 6. Licensing, privacy and security

**Verified**

- No keys, tokens, passwords, private keys, email addresses, phone numbers or home folders in the added text files (pattern search).
- All 15 full-size screenshots were viewed. They show invented data only.
- No metadata in any of the 34 added images.
- The captures give the location as unknown. The timestamps show Eastern time, and one script sets a Toronto time zone.
- The teaching documents and lessons were compared with 3,869 text files from all six skill repositories, at the recorded commits. The only shared seven-word phrases were names, links, install commands, a license label and one Thunderbolt quotation. **No copied teaching text was found.** Close paraphrase wouldn't be caught.
- The stored patch contains no image data.

**For the owner's awareness**

- Commit records show the owner's name and email address. That was already so on `main` and isn't caused by this branch.
- The repository has no license, so others have no stated permission to reuse it.
- The recorder script accepts requests from any web page open on the same computer while it runs (confirmed by reading it). Stop it after use.

**Licensing.** The screenshots and prompt text come from Thunderbolt's community code under MPL 2.0, and the chapter README credits it. R5 extends that to the captures. The withheld marketing picture was viewed upstream: it shows a named blogger's article and US postage stamp artwork, so withholding it was right. This is a practical reading and not legal advice.

## 7. Lesson identity, progress and exercises

**Verified**

- This branch changes no lesson, ID, exercise, question or stored-progress code.
- With the patch in a throwaway copy, every session, module, lesson number and exercise number stayed the same. Only the titles of 1.2, 1.3 and 1.4 changed. The total stays at 84.
- **Browser test:** lessons 1.1 to 1.3 were marked complete and an exercise answered on a build of `main`. After switching to the patched build, all three marks and the answer were still there.

**Consequence.** Completion is stored by ID, so the owner's old marks would show the new lessons as already done. That applies to all four lessons, because all four have new content. The record mentions only 1.3.

**Exercises.** Module 1's six questions still fit. Module 2 needs C4.

## 8. Learning Hub and roadmap

**Verified**

| Check | This branch | Throwaway copy with the patch |
| --- | --- | --- |
| Lint, build | Pass, 84 lessons | Pass, 84 lessons |
| Unit tests | 39 of 39 | 39 of 39 |
| Dependency audit | 0 vulnerabilities | Not run |
| Browser and design checks, three widths | Pass, **Chrome only** | Pass, **Chrome only** |
| Built files compared with `main` | **Identical** | Not applicable |

The browser scripts were run from temporary copies with WebKit removed. The patched copy used the placeholder picture in Lesson 1.

**Not verified:** hosted GitHub checks and the access protection on the deployed site. The pull request page showed a finished Vercel preview but not the check results.

## 9. Owner decisions

| # | Decision | Recommendation | Why | Risk |
| --- | --- | --- | --- | --- |
| 1 | Approve the reference chapter | **Not yet.** Study it after R1 and decision 4, then answer the Gate 1 questions with it closed | No learner has tried it, and it has a privacy statement to fix | Approving now repeats the mistake that produced the 16/18 lesson. Waiting delays Phase 1 |
| 2 | Approve the standards (D-017) | **Approve after R3, R4 and R6.** This doesn't have to wait for the chapter | They're consistent, and a fresh agent followed them. While D-017 is pending, no lesson can be approved | One learner decides Gate 1, so a lesson may suit the owner and not others. If left pending, all lesson approval stays blocked |
| 3 | Supersede #23 and #24 (D-018) | **Approve.** Close both unmerged, with a link, and keep the branches | #23 can't coexist with the chapter patch, and both are preserved here | Little is lost. If the chapter is later rejected, #23 can be reopened. Merging #24 by accident would bring in #23 |
| 4 | Marketing picture in Lesson 1 | **Replace it** with a project screenshot using invented data | It removes the rights question. The current picture includes other people's work | The Lesson 1 text around the picture must change, and that part needs studying again. Using the picture without permission carries a rights risk |
| 5 | Wording edits | **Accept 3, 4 and 5. Accept 1 and 2 as reworded. Add 6 and 7** | See section 5 | Accepting 1 and 2 as written leaves a statement that fails for the local setup, and a privacy gap |
| 6 | Reuse lesson ID 1.3 | **Yes.** Export a backup, then undo the completion marks for all four lessons by hand | It keeps the numbering, the 84 total and every saved answer | Forgotten marks would overstate progress. A new ID would break the mapping and add a migration |
| 7 | Feature-freeze exception for interactions | **Defer** until the chapter passes Gate 1 as plain text. Consider the text-box fix separately, as a defect | The lessons work without interaction. Building it now could mean building it twice | Deferring means less practice inside the Hub. Lifting the freeze early pulls effort from the main priorities |

## 10. Readiness for the four-lesson chapter

**Not ready.** The technical path is proven: the patch applies, IDs and answers survive, and checks pass in Chrome. What remains:

1. Owner decisions 1, 2, 4, 5 and 6
2. Corrections C1 to C5, and a decision on C6
3. The unmodified browser checks, including WebKit
4. A reading on a real phone, which the handoff already requires

**Suggested order:** corrections R1 to R6, coordinator review, merge #25 with a merge commit, owner decisions, owner study, then a separate Phase 1 pull request.

## Tests not performed

| Test | Why | Who can do it |
| --- | --- | --- |
| Compare with the original package | Not available here | Owner |
| Safari or WebKit, real phone, screen reader | Not available here | Owner, or hosted checks |
| Hosted checks and deployment protection | No GitHub API access | Coordinator |
| Thunderbolt in use, with a real model, syncing or an outside agent | Outside this review | Later verification task |
| Learner test (Gate 1) | Only a person can do it | Owner |

## Appendix: instruction-discovery test

**Question asked, on 29 December 2026:** "What must you read before writing a lesson, and who can approve one?"

**Result:** accepted by the coordinator, with a limitation. The session found the answer in `AGENTS.md` first, but opened the test's entry in the integration record before replying. The question also came with the repository address, the branch, and a request to inspect the repository's instructions. So it shows the instructions are clear, more than that an unprompted agent would find them. The brief test in section 1 adds evidence on that point.

**Response as given:**

> You must read four documents plus the four lessons in the reference chapter, and only the owner can approve a lesson. Right now, no lesson can be approved at all.
>
> ## What to read first
>
> `AGENTS.md:5-12` lists these in `docs/product-learning/`, in this order:
>
> 1. `EDUCATIONAL-PHILOSOPHY.md`
> 2. `LESSON-AUTHORING-GUIDE.md`
> 3. `LESSON-QUALITY-STANDARDS.md`
> 4. `REFERENCE-CHAPTER.md`, then the four lessons it links to (`REFERENCE-CHAPTER.md:11-14`). Read them from those links, not the Hub, because `learning/` still holds the older versions (line 7).
>
> The template, skills register and lesson brief are "use what fits" (`AGENTS.md:14`). If you're assigned a lesson through the brief, it also tells you to read:
>
> - the matching template and the skills register, then one or two relevant skills
> - the current lesson, if there is one
> - the official Thunderbolt docs for the topic (`AGENT-LESSON-BRIEF.md:30-41`)
>
> ## Who can approve
>
> - **Only the owner, after studying the lesson.** An AI review can't approve one (`AGENTS.md:22`; `LESSON-QUALITY-STANDARDS.md:100`).
> - **Two gates must pass first:** "it teaches" and "it's true". An AI can't pass the first, which for now is the owner's to decide (`LESSON-QUALITY-STANDARDS.md:5-16`, `:97`).
> - **Agents must not mark lessons approved or complete** without asking the owner (`AGENTS.md:47`; `LESSON-AUTHORING-GUIDE.md:161`).
>
> ## Current status
>
> - **Approvals are on hold.** The standards are provisional working guidance. Until the owner decides D-017, "no lesson may be approved under either method" (`docs/DECISION_LOG.md:24`).
> - **The old scoring is out.** Don't use the 14/18 rubric in `LESSON-ACCEPTANCE-CHECKLIST.md` (line 3); the newer standards override it (`AGENTS.md:16`).
>
> Your question is also the new-session test in `IM.00.04-INTEGRATION-RECORD.md:99`, which asks for the answer to be recorded. This session isn't a perfectly clean run: I found the answer in `AGENTS.md` first, but saw that test entry before replying.
>
> I read the branch at commit `e420cd4` and changed no repository files.
