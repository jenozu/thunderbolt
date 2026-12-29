# Lesson quality standards

Status: **provisional**. Proposed, pending owner approval. On approval, this replaces the [earlier version of this file](history/PL.00.03/LESSON-QUALITY-STANDARDS.md) and the scoring in [`LESSON-ACCEPTANCE-CHECKLIST.md`](LESSON-ACCEPTANCE-CHECKLIST.md).

## Two gates, and both must pass

| | Gate 1: it teaches | Gate 2: it's true |
| --- | --- | --- |
| Question | Did a learner understand and use it? | Is every claim supported and current? |
| Decided by | A person who studied it. For now, the owner | Whoever checks the sources and the product |
| Evidence | The learner's explanation, answers and feedback | Companion notes with sources and versions |
| Result | Pass or not yet | Pass or not yet |

There is no combined score. A strong result at one gate can't make up for the other.

**An AI reviewer can't pass Gate 1.** It can find problems and say that a lesson is ready for a learner to try. It can't report that someone understood.

## Before a learner sees it

A quick check to avoid wasting their time. An AI can do this.

- [ ] The opening gives a reason to care before the first new term
- [ ] Every term is explained where it's first used
- [ ] New ideas number about three, or there's a good reason for more
- [ ] One case is followed all the way through
- [ ] The learner has to predict, decide, do or explain something
- [ ] No evidence labels, commit numbers, audit codes or rubric language
- [ ] It can be read on a phone, and images have useful alt text
- [ ] The interactive parts also work as plain text

## Gate 1: it teaches

The learner studies the lesson once, at a normal pace, then closes it.

### 1. Comprehension

Ask: *"Explain this to someone who hasn't heard of it."*

Passes when the main idea is right and in their own words. Exact terms aren't needed.

### 2. Transfer

Describe a situation the lesson didn't mention. Ask: *"What would happen, or what would you do, and why?"*

Passes when the reasoning is right, even if a detail is off. Use a new situation each time you retest.

### 3. Practical use

For lessons about doing something: the learner gets a real result with their own material and can say whether it's correct. For conceptual lessons: they can name a decision they'd now make differently, or a question they can now answer.

### 4. Readability

Ask: *"Where did you slow down, reread or lose interest?"*

Passes when no essential part needed several readings. Record the exact sentence each time.

### 5. Personal response

Ask: *"Was this worth your time? Would you want the next one taught this way?"*

This counts. A lesson the learner found confusing or tedious has not passed, whatever else is true.

### Remembering it later

After about a week, ask one question from the lesson without warning. If it's gone, add a recall question to a later lesson. This doesn't undo a pass.

## Gate 2: it's true

- [ ] Each product claim matches a current official source, or something observed in a named version
- [ ] Features that are only planned are described as planned
- [ ] Simplifications hold for the cases the learner will meet
- [ ] Anything affecting money, privacy, security or permissions was checked within the last 30 days
- [ ] Nothing is described as tested unless it was
- [ ] Screenshots are real and show their version in the notes
- [ ] Conflicts between sources are recorded in the notes

### Fixing an accuracy problem

Correct the sentence in plain words, as briefly as possible. Put the detail in the notes. Then reread the section as a learner. If it became harder to follow, rewrite it.

A lesson that passed Gate 1 needs only the changed part tested again, unless its main idea changed.

## Stop immediately if

- a claim could cost the learner money, expose their data or mislead them about safety
- something is presented as tested, observed or official when it isn't
- the learner would have to use real secrets, private information or a paid service without choosing to
- an existing lesson ID, exercise or progress record would change by accident

## Status words

| Status | Meaning |
| --- | --- |
| Draft | Being written |
| Ready for learner | The quick check is done and the facts are checked |
| Not yet | A gate failed, with the reason recorded |
| Approved | Both gates passed and the owner said so |
| Needs recheck | The product changed or a source is out of date |

Only the owner can set **Approved**.

## Record

~~~md
Lesson:                     Version studied:
Learner and date:

Explanation, in their words:
New situation used, and their answer:
What they made or decided:
Where they slowed down:
Their response:

Gate 1: pass / not yet, because
Gate 2: pass / not yet, because (link to notes)
Owner decision:
~~~

## Why the old rubric is proposed for retirement

It gave 0 to 3 points in six areas and approved a lesson at 14 out of 18. The areas mainly rewarded accuracy, sourcing and assessment design. None asked whether a beginner had understood. PR 23's Lesson 1.1 reached 16, and the owner found it confusing. The reviewer had noted that no learner was tested, and the process approved it anyway.

Its safeguards about unsupported claims, secrets, false testing and lesson IDs were good, and they're kept above. Retiring the rubric needs the owner's approval (D-017).
