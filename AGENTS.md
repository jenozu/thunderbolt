# Instructions for agents

This is an independent, personal project for learning Thunderbolt. It isn't affiliated with Thunderbolt or Mozilla. `CLAUDE.md` only points here, so this is the one file to maintain.

## Before you write, change or review a lesson

Read these in `docs/product-learning/`, in this order:

1. [EDUCATIONAL-PHILOSOPHY.md](docs/product-learning/EDUCATIONAL-PHILOSOPHY.md)
2. [LESSON-AUTHORING-GUIDE.md](docs/product-learning/LESSON-AUTHORING-GUIDE.md)
3. [LESSON-QUALITY-STANDARDS.md](docs/product-learning/LESSON-QUALITY-STANDARDS.md)
4. [REFERENCE-CHAPTER.md](docs/product-learning/REFERENCE-CHAPTER.md), then the four lessons it links to

Then use what fits: [LESSON-TEMPLATE.md](docs/product-learning/LESSON-TEMPLATE.md) for a starting shape, [EDUCATIONAL-SKILLS-REGISTER.md](docs/product-learning/EDUCATIONAL-SKILLS-REGISTER.md) for outside methods, and [AGENT-LESSON-BRIEF.md](docs/product-learning/AGENT-LESSON-BRIEF.md) to assign a lesson. [The folder's README](docs/product-learning/README.md) maps everything else.

**Status: provisional, pending owner approval** (D-017 in the [decision log](docs/DECISION_LOG.md)). Use them as the working guidance for how lessons are written and judged. Where older files disagree about that, including `LESSON-ACCEPTANCE-CHECKLIST.md`, `learning/INSTRUCTOR_GUIDE.md` and any scoring rubric, these win. Don't call the standards or the chapter approved until the decision log says so.

The short version:

- Give the learner a reason to care before introducing a term.
- Keep verification notes out of lessons. They go in `docs/product-learning/verification/`: [one file for a single lesson, one folder for a chapter](docs/product-learning/LESSON-TEMPLATE.md#companion-notes).
- An AI review can't approve a lesson. Only the owner can, after studying it.
- Never claim something was tested, installed or observed unless it was.

## Project rules that still apply

The standards cover teaching only. For priorities and scope, follow [PROJECT_FOCUS.md](docs/PROJECT_FOCUS.md), [MASTER_CHECKLIST.md](docs/MASTER_CHECKLIST.md) and the [decision log](docs/DECISION_LOG.md).

- A feature freeze is in force. New application features need the owner's explicit approval.
- The owner learns by building. Don't generate a complete feature implementation unless the owner has authorized it.
- Don't mark the owner's learning or portfolio work as done.
- This repository is public. Never commit secrets, personal information, employer data or images without clear rights. Use invented data.

## Protect existing work

- Lesson progress is stored under IDs taken from headings such as `## Lesson 1.1 — Title`. Don't change existing numbers, module IDs, session folders, exercise numbers or question numbers.
- Change only the lesson you were asked to change.
- `learning-app/CONTENT_AUTHORING.md` explains the file format. Lesson text belongs in `learning/`, never in application code.
- Files under `docs/product-learning/history/` and `reviews/` are records. Don't copy their style or act on them.

## Before you hand over

From `learning-app/`: `npm ci`, `npm run lint`, `npm test`, `npm run build`. Report what you ran and what you didn't.

## Ask the owner first

Merging, closing pull requests, deploying, new application features, paid services, contacting anyone, publishing anything, or marking lessons approved or complete.
