# Lesson templates

Status: **provisional**. Proposed, pending owner approval.

These are starting points. Choose the one closest to what the learner needs to do, then change it. Combine two when that helps. Leave out anything that isn't earning its place.

## What every lesson shares

1. A reason to care, before any new term
2. A few new ideas, in the order they depend on each other
3. At least one concrete case followed all the way through
4. Something the learner does, decides or predicts
5. A way for the learner to find out whether they understood

How these look is up to you. A lesson can open with a mistake, a screenshot, a question or a story.

## Technical shape for the Learning Hub

~~~md
## Lesson X.Y — Title

Opening paragraph.

### Section heading

Text, images, tables and lists.

### Answers

Answers and reasoning for the checks above.
~~~

- Keep the number in an existing heading. The learner's progress is stored under it.
- Use `###` and `####` inside a lesson.
- The Hub shows plain Markdown only. HTML tags appear as text.
- Images must be inside `assets/`, with a relative path and alt text.
- Lists can't be nested, and a quotation should be a single line.

---

## A. Conceptual lesson

*For "What is this, and why does it exist?" See reference Lesson 1.*

1. A situation where the learner would want this idea
2. What goes wrong without it
3. The idea in plain words, then its name
4. A comparison with something familiar, and where the comparison fails
5. The idea seen in the real product
6. A misunderstanding to correct, in the learner's own words

Watch for: defining related terms just because they're related.

## B. Product feature explanation

*For "What does this feature do for me, and when should I use it?" See reference Lesson 2, and "Project, skill or memory?" in Lesson 3.*

1. The task that's annoying without the feature
2. The same task with it
3. What the feature asks in return: setup, cost, access, limits
4. When to choose something else
5. Several short cases to judge, including one where the feature is the wrong choice

Watch for: a list of capabilities. If a sentence could appear on a sales page, replace it with a case.

## C. Guided application walkthrough

*For "Help me do this." See reference Lesson 3.*

1. What the learner will have made by the end, and what they need first
2. Steps with a picture wherever the screen could confuse
3. The reason for any step that looks odd
4. A point where they compare the result with what they expected
5. What to do when it doesn't work
6. The same thing again with their own material and no script

Watch for: untested steps. Follow your own instructions from a clean start.

## D. Technical architecture lesson

*For "How does it work underneath?" See reference Lesson 4.*

1. Something the learner has already seen and can't yet explain
2. A prediction
3. One real event followed from start to finish, with actual contents
4. Each part named as it appears
5. What changes when one part is swapped
6. Faults to diagnose using the explanation
7. An explanation for two different audiences

Watch for: starting with a diagram of every component. Follow one event, and let the diagram grow from it.

## E. Practical exercise

*For "Let me try." Can stand alone or follow another lesson.*

1. A task with a purpose, and roughly how long it takes
2. Safe material to use, or advice on choosing their own
3. What a good result looks like, stated so the learner can check it
4. One hint, kept separate from the instructions
5. An example answer with its reasoning
6. A harder variation

Watch for: "explore the feature". Ask for a result.

## F. Troubleshooting lesson

*For "It isn't working, and I want to know why."*

1. The symptom, exactly as the learner sees it
2. What they'd probably try first, and what that would show
3. The parts involved, and how to tell which one is at fault
4. One fault worked through, including a wrong turn
5. A short table of symptoms, meanings and actions
6. A new fault to diagnose alone

Watch for: a list of fixes with no reasoning. The learner should be able to handle a fault that isn't on the list.

---

## Companion notes

Every lesson needs notes, kept outside the lesson in `docs/product-learning/verification/`. Choose by how the lesson was written:

- **A lesson on its own:** one file, `<session>-<lesson>.md`. For example, `session-03-lesson-3.2.md`.
- **Lessons written together as a chapter:** one folder, `<chapter>/`. Share the sources and tests, and include a table showing which lesson each claim belongs to. [`intro-chapter/`](verification/intro-chapter/TECHNICAL-VERIFICATION.md) is the example.

Don't keep both for the same lesson. If a lesson from a chapter is later revised alone, update the chapter's notes.

Either way, cover this:

~~~md
# Notes for session-01 / lesson-1.1

Product version and date:
What the learner should be able to do:
Belief this lesson corrects:

## Claims
| Claim | How we know | Source and version | Still uncertain |

## What was tried, and what wasn't

## Sources that disagree

## Learner test
Date, what was asked, the learner's words, what changed.
~~~
