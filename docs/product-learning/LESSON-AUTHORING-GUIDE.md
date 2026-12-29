# Lesson authoring guide

Status: **provisional**. Proposed, pending owner approval.

Follow this when you plan, write or revise a lesson. Read the [philosophy](EDUCATIONAL-PHILOSOPHY.md) first, and study the [reference chapter](REFERENCE-CHAPTER.md) for how the thinking looks in practice.

## The workflow at a glance

1. Confirm the assignment and the learner
2. Research the product
3. Plan backward from what the learner will be able to do
4. Try it yourself
5. Write
6. Build visuals and interaction
7. Write the checks
8. Revise in two separate passes
9. Test with the learner
10. Hand over

Don't skip step 3 because the topic seems obvious, or step 9 because the lesson reads well to you.

## 1. Confirm the assignment

Write down the lesson ID, the topic, what the learner already knows, and what is out of scope. Work only on the lesson you were given. If the ID already exists, the heading number, file and module must stay the same, because they hold the learner's progress.

## 2. Research the product

Read the official documentation for the topic, then the matching notes in the upstream repository. The documentation can lag behind the app. In December 2026 the introduction page still said that individuals needed a server, while the app offered a way to start without one.

When sources disagree, prefer what the current app does, and record the conflict in the companion notes.

Collect facts in separate notes as you go. [Where to keep them](LESSON-TEMPLATE.md#companion-notes) depends on whether you're writing one lesson or a chapter. Use this shape:

| Claim | How we know | Source and version | Still uncertain |
| --- | --- | --- | --- |
| Follow-up messages resend the conversation | Observed | Local build of 0.1.182, two setups | Very long chats |

"How we know" is one of: observed, documented, general knowledge, planned, or inferred. This table never goes into the lesson.

## 3. Plan backward

Answer these before writing any prose:

1. **What will the learner explain or do at the end, without help?** Write the final question now.
2. **What would a sensible beginner get wrong?** Build the lesson around correcting it.
3. **Which new ideas are essential?** List them. If there are more than about three, split the lesson or move some out.
4. **What situation makes those ideas necessary?** Reuse the tool library where it fits. Choose something else when it would be forced.
5. **In what order do the ideas depend on each other?**

Then pick a starting point from the [templates](LESSON-TEMPLATE.md).

## 4. Try it yourself

If the lesson involves the product, use the product. Record the version, the setup, what you did and what happened. Use invented data and no paid services unless the owner agrees.

If you can't run something, don't describe it as if you had. Either teach from the documentation and say so in the notes, or ask the owner to try it with you.

A test stand-in is fine for showing how the app behaves. Say plainly in the lesson when a picture shows one, because the learner will notice that their screen is different.

## 5. Write

Open with the situation. Move to the idea. Give it a name last. Then use it.

- Write to one person, as you would explain it across a table.
- Give the reason for each step.
- Work one example all the way through. Give less help on the next.
- When you use a comparison, say where it stops being true.
- Keep a caution next to the decision it affects, and state it once.
- Cut any sentence that only announces what's coming or repeats what was said.

### From our own lessons: less effective and more effective

**Naming before needing**

> Less effective (PR 23, Lesson 1.1): "You, the person, type into the **client**: the Thunderbolt app on your device. It keeps a local chat record and displays replies. The **model** is the system that generates the words in an answer; that process is **inference**. The workspace and model have different jobs."

> More effective (reference chapter, Lesson 1): "So there are two separate things here, and each has a name. The place is a **workspace**: the app you open, type into and organize your work in."

The first introduces three terms in four sentences, to a reader with no reason to want them. The second arrives after a problem that needs two things to be separate, and names one at a time.

**Summary in place of teaching**

> Less effective (`main`, Lesson 1.2, in full): "Choose your AI: model flexibility and less dependency on one provider. Bring your tools: compatible agents, skills and integrations can extend tasks. Keep your independence: open source, local-first storage and self-hosting options can provide more control."

> More effective (Lesson 2): "For the grant, you could pick a top commercial model and accept paying a little for it. For the member feedback, you could pick a model that runs entirely on your own laptop. Both jobs happen in the same app, a menu apart."

The first is true and leaves nothing to picture. The second lets the learner see the benefit happen.

**Caveats written for a reviewer**

> Less effective (PR 23): "The product descriptions above are **official documentation, untested here**. The roles and packing-list trace are a **conceptual illustration**. At upstream source revision `b9a7973`…"

> More effective (Lesson 3): "In the pictures below, the model is called *Request Recorder*. It's a stand-in used to make this lesson, not a real AI, and you can't download it. Where you see that name, you'll see your own model."

Both are honest. The first protects the author. The second helps the learner, and the rest of the evidence sits in the companion notes.

**An example with nothing at stake**

> Less effective (PR 23): "Turn this fictional packing list into one sentence: two shirts, a charger and a notebook."

> More effective (Lesson 1): "There's a folder of member feedback to summarize, full of names and complaints that you would rather not hand to an outside company."

Nobody needs AI for the packing list, so it can't show why any choice matters. The feedback folder raises the privacy question by itself.

**Sending the learner away**

> Less effective (`main`, Lesson 1.1): "Start with https://www.thunderbolt.io/ and follow its current documentation links."

> More effective: teach the thing, then link the official page for more.

**Worth keeping from the original lessons**

> `main`, Lesson 1.5: "a fictional stock lookup publishes a read-only operation with SKU as input. The assistant requests SKU A-100; the server returns quantity 7; the assistant interprets that data."

One concrete case, followed from start to finish. That is why it works.

## 6. Build visuals and interaction

Use a visual when it shows something words can't: a layout, a sequence, a before and after. Put it next to the sentence it supports, and give it alt text that says what it teaches.

- Prefer real screenshots, taken from a named version, with invented data and no personal details.
- Never draw a fake screenshot. Label a diagram as a diagram.
- Get permission before using a marketing image publicly.

Use interaction when the learner should predict, choose or sort. Clicking to reveal more text isn't interaction worth building. Every interactive element needs a plain version that teaches the same thing without scripts, and the plain version is what you write first.

## 7. Write the checks

- Start with recall from an earlier lesson, except in the very first one.
- Ask for a prediction before anything surprising.
- Base each wrong answer on something a real beginner would think.
- Explain the reasoning in the feedback. For a wrong answer, point at the clue and invite another try.
- Include at least one case the lesson didn't cover.
- End by asking for an explanation, then show an example answer and say what to look for.

Don't ask the learner to classify evidence, recite caveats or repeat a definition.

## 8. Revise, in two separate passes

**Pass one is about teaching.** Read as the learner. Mark every place where you'd slow down. Check that no term appears before its explanation. Read it aloud. Cut.

**Pass two is about facts.** Check each claim against your notes. When something is wrong or too broad, correct it with the shortest plain sentence that makes it true. Put the detail in the companion notes.

Then repeat pass one on everything that pass two changed. This is where lessons turn back into compliance documents. If a correction needs three qualifications, the claim is probably too broad. Narrow the claim.

## 9. Test with the learner

Use the questions in the [quality standards](LESSON-QUALITY-STANDARDS.md). Record the learner's own words and where they got stuck. "It was clear" isn't evidence. An explanation in their own words is.

Revise the part that failed, and ask again with a new situation. After two rounds without improvement, change the example or the order instead of rewording.

## 10. Hand over

Deliver:

- the lesson, with no verification notes in it
- the companion notes: claims, sources, versions, what was tried, what wasn't
- images with the version and date they were taken
- what the learner test showed, or a plain statement that it hasn't happened yet

Never mark a lesson approved or a learner's progress complete. Both belong to the owner.
