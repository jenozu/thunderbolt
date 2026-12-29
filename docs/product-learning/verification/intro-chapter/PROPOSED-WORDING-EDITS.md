# Proposed wording edits

Status: **not applied anywhere**. You asked for the chapter to be preserved, so the lessons in this package keep their original wording. These five small edits came out of the extra checks. Each is one sentence or less, written to stay readable.

I recommend all five. Edits 1 to 4 fix statements that are too absolute. Edit 5 fixes a statement that is incomplete.

## 1. Very long chats (Lesson 4, "Why long chats become slow and costly")

> **Now:** Every turn resends all the turns before it.

> **Change to:** Every turn resends all the turns before it. (When a chat gets very long, Thunderbolt can swap the oldest part for a summary so that it still fits.)

**Why:** resending was observed on two setups. The project's architecture notes also describe automatic summarizing on one of them, at about 80% of the model's limit. We didn't test the summarizing.

## 2. What the server can read (Lesson 2, "Keep your independence")

> **Now:** …they're scrambled before they leave, so the server holding the copy can't read them.

> **Change to:** …they're scrambled before they leave, so the server holding the copy can't read what you wrote.

**Why:** titles and messages are encrypted. Dates, ordering and device names aren't.

## 3. Organizations can keep a recovery key (Lesson 2, clinic answer)

> **Now:** They'd still need their own legal and security review.

> **Change to:** They'd still need their own legal and security review, including whether to keep a master key that can unlock synced chats.

**Why:** the documentation describes an optional recovery key held by the organization. With it on, "the server can't read this" has an exception that matters to a clinic.

## 4. What an outside agent receives (Lesson 4, comparison table)

> **Now:** Your memory and other chats | Available, if you allow it | Not available to it

> **Change to:** Your memory and other chats | Available, if you allow it | Not available. It does receive the chat you hand over

**Why:** moving a chat to an outside agent sends that chat's earlier messages, including anything repeated from memory.

## 5. Subscriptions that include some key usage (Lesson 2, "Choose your AI")

> **Now:** (Some of Claude's higher plans do include a monthly key allowance, so check yours.)

> **Change to:** (Some higher plans from both companies include a monthly allowance for this, so check yours.)

**Why:** OpenAI's help pages describe API credits for eligible ChatGPT Pro and Business subscribers. Billing is still separate at both companies.

## Where to make each edit

| File | Edits |
| --- | --- |
| `chapter/html/index.html` | 1 to 5. Edit 3 is in the quiz data near the end of the file |
| `chapter/markdown/` lessons 2 and 4 | 1 to 5 |
| `chapter/interactive/interactions.json` | 3 |
| The Hub lessons, after the patch is applied | 1 to 5 |
