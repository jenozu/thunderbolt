# Proposed wording edits

Status: **prepared, not approved, and not applied anywhere.** The preserved lessons keep their original wording. The owner decides.

Revised in IM.00.04 Revision 02, 29 December 2026, after the [QA.00.04 review](../../reviews/QA.00.04-REVIEW.md). Edits 3, 4 and 5 are unchanged. Edits 1 and 2 are reworded. Edits 6 and 7 are new. The first version is in commit `e420cd4`.

**Edit 6 matters most.** Without it, a learner could wrongly believe that a Thunderbolt server can never read their messages.

Every edit was checked again against Thunderbolt's documents and source at commit `05c60e4`, version 0.1.182. That shows what the project says and what the code is written to do. **None of these behaviors was seen running.**

| Edit | Lesson | About | Change since the first version |
| --- | --- | --- | --- |
| 1 | 4 | Very long chats | Reworded |
| 2 | 2 | What the server stores | Reworded |
| 3 | 2 | An organization's recovery key | None |
| 4 | 4 | What an outside agent receives | None |
| 5 | 2 | Included key usage | None |
| 6 | 4 | What the server can read in passing | New |
| 7 | 2 | Usage reporting | New |

## 1. Very long chats (Lesson 4, "Why long chats become slow and costly")

> **Now:** Every turn resends all the turns before it.

> **Change to:** Every turn resends all the turns before it. (With many cloud models, Thunderbolt can swap the oldest part of a very long chat for a summary so that it still fits.)

**Why:** the first version said this happens in any long chat. It doesn't. A local model with no key goes down a different path that has no automatic summary, and that is the Ollama setup Lesson 3 teaches.

**Evidence**

- `docs/internals/architecture/in-browser-agent-harness.md`, "Context compaction": the built-in agent considers summarizing at 80% of the model's limit, and sooner for small limits.
- `src/acp/built-in-adapter.ts`, lines 427 to 433: a connection with no key returns nothing here, so it stays on the older path.
- Resending the whole conversation was **observed** on both paths, in the [recorded requests](evidence/README.md).

## 2. What the server stores (Lesson 2, "Keep your independence")

> **Now:** …they're scrambled before they leave, so the server holding the copy can't read them.

> **Change to:** …they're scrambled before they leave, so the server storing that copy can't read what you wrote.

**Why:** the promise covers the stored copy only. "Storing that copy" keeps it from sounding like a promise about messages on their way to a model, which edit 6 covers. Dates, ordering and device names also stay readable.

**Evidence:** `docs/admin/security-and-privacy.md`. "Encryption covers stored rows", and the operator can see every field outside the encrypted list.

## 3. An organization's recovery key (Lesson 2, clinic answer)

> **Now:** They'd still need their own legal and security review.

> **Change to:** They'd still need their own legal and security review, including whether to keep a master key that can unlock synced chats.

**Why:** an organization can choose to hold a key that unlocks synced content. That matters to a clinic.

**Evidence:** `docs/self-hosting/configuration.md`, "Organizational key escrow": off by default, and lets an operator holding the private key decrypt data offline. `docs/admin/security-and-privacy.md` says the same.

## 4. What an outside agent receives (Lesson 4, comparison table)

> **Now:** Your memory and other chats | Available, if you allow it | Not available to it

> **Change to:** Your memory and other chats | Available, if you allow it | Not available. It does receive the chat you hand over

**Why:** moving a chat to an outside agent sends its earlier messages too.

**Evidence:** `docs/using/memory.md`: the agent receives the chat's earlier messages, including anything repeated from memory or from another chat.

## 5. Included key usage (Lesson 2, "Choose your AI")

> **Now:** (Some of Claude's higher plans do include a monthly key allowance, so check yours.)

> **Change to:** (Some higher plans from both companies include a monthly allowance for this, so check yours.)

**Why:** both companies now offer this. Billing is still separate.

**Evidence,** checked 29 December 2026 through a page reader that returns summaries, not the raw page:

- [OpenAI](https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions): Pro, and Business with paid seats. Plus isn't included.
- [Anthropic](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans): Max, Ultra and Team. Pro isn't included. A [second page](https://support.claude.com/en/articles/9876003-why-is-claude-api-usage-billed-separately-from-my-paid-claude-plan) confirms separate billing.
- Both have to be claimed first, after seven days on the plan.

Plans change. Check again within 30 days of publishing.

## 6. What the server can read in passing (Lesson 4, "Browser, signed in")

> **Now:** …The documentation says the server doesn't store your key.

> **Change to:** …The documentation says the server doesn't store your key. Whoever runs that server could read your message on its way through, unless you're using a model marked Private.

**Why:** the lesson says the message passes through the server, but not that the server can see it. Read next to Lesson 2's "can't read them", that misleads. Our [standards](../../LESSON-QUALITY-STANDARDS.md) don't allow a lesson to mislead someone about safety.

**Evidence**

- `docs/admin/security-and-privacy.md`, lines 284 to 287: operators can see prompts, replies and attachments in transit for requests relayed through the server.
- `docs/using/chat.md`: for models marked Private, the relaying server can't read the request.

**The desktop app has the same exposure** when Use Cloud Proxy is on. The sentence above covers only the browser. If the owner prefers to cover both, put this after the list instead:

> Whenever a message passes through a Thunderbolt server, whoever runs it could read the message on the way, unless you're using a model marked Private. That includes the desktop app with Use Cloud Proxy on.

## 7. Usage reporting (Lesson 2, "What isn't there yet")

> **Now:** The documentation says these never include what you typed or the replies.

> **Change to:** The documentation says these never include your messages or the replies.

**Why:** "what you typed" is too broad. If you add a custom model, the name you type for it can be included.

**Evidence:** `docs/admin/security-and-privacy.md`, "Telemetry": prompts and responses are never collected, with two exceptions to the wider rule. A custom model's name is the text the user typed, and an error report can contain a web address.

## Where each edit goes

Line numbers are for this branch and the [stored patch](integration-trial/README.md).

| Edit | Markdown lesson | `html/index.html` | `interactions.json` | Stored patch |
| --- | --- | --- | --- | --- |
| 1 | Lesson 4, line 125 | 218 | – | 626 |
| 2 | Lesson 2, line 39 | 101 | – | 201 |
| 3 | Lesson 2, line 116 | 271 | 113 | 278 |
| 4 | Lesson 4, line 142 | 228 | – | 643 |
| 5 | Lesson 2, line 23 | 93 | – | 185 |
| 6 | Lesson 4, line 158 | 236 | – | 659 |
| 7 | Lesson 2, line 78 | 115 | – | 240 |

Each original sentence appears once in each place listed. The [implementation plan](../../PL.00.04-PHASE-1-PLAN.md) says when and where to apply them.
