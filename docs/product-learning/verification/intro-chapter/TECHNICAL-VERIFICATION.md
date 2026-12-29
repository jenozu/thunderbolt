# Technical verification

28 December 2026, revised 29 December 2026 after the [QA.00.04 review](../../reviews/QA.00.04-REVIEW.md). This file is newer and fuller than the verification section in `TEACHING-NOTES.md`. Where they differ, use this one.

**Product:** Thunderbolt web client, `thunderbird/thunderbolt` commit `05c60e44cc060177a27bf18ab4e05555198d5eac`, version 0.1.182. Run from source as a local development build, with no server and no account, using the project's own setting to skip onboarding.

**Stand-in model:** a small local program that saves each request and returns fixed text. No real AI model answered anything.

## Observed

| What | Result |
| --- | --- |
| Empty app | Shows "Connect your AI" with "Use my own provider" and "Continue with email" (waitlist) |
| Adding an AI | A connection first, then a model from it |
| Project instructions | Included in the request, word for word |
| Skill | Only its description is sent at first. The full text follows after the model asks |
| Follow-up message | The whole conversation is sent again, including the tool request and its result |
| Search | Found a word in an earlier message |
| Live web app | Opens on the same welcome screen. We stopped at its terms |

### Three runs

| | Run 1 (used in the lesson) | Run 2, no key | Run 2, dummy key |
| --- | --- | --- | --- |
| System prompt, characters | 13,756 | 13,445 | 15,201 |
| System prompt, words | 2,167 | 2,118 | 2,410 |
| Tools offered | 12 | 11 | 15 |
| Whole conversation resent | Yes | Yes | Yes |
| Skill text held back at first | Yes | Yes | Yes |

Run 1 had other chats in the project, so it also offered the tool that searches them. In this version, Thunderbolt's own agent has two internal routes. A connection with a key used the fuller one, which adds tools for working with files. The lesson's numbers describe run 1. Its point, that several pages go out with one short message, held every time.

## Which lesson each claim belongs to

| Lesson | Areas below |
| --- | --- |
| 1. What is Thunderbolt? | None of its own. Its picture needs replacing |
| 2. Why use Thunderbolt? | Billing, Encryption, Tool permissions, Usage reporting |
| 3. Exploring Thunderbolt | Conversation history, for the local setup |
| 4. How Thunderbolt works | Messages passing through a server, Tool permissions, Outside agents, Conversation history, and the three runs above |

## Areas checked in detail

### Billing

**Lesson says:** a subscription generally doesn't cover use through a key.
**Supported by:** three help pages, checked on 29 December 2026 through a page reader that returns summaries, not the raw page: OpenAI's page on included credits, and Anthropic's pages on included credits and on separate billing. OpenAI's general billing page couldn't be opened by the reviewer, so for that company, separate billing still rests on a search extract.
**Correction:** both companies include some credits with certain higher plans, which must be claimed first. ChatGPT Plus and Claude Pro aren't included. The lesson mentions only Claude. See edit 5.
**Open:** which outside agents can use an existing subscription. Your repository already researches this in `docs/D02_A01_ACP_SUBSCRIPTION_RESEARCH.md`. The chapter makes no claim about it.

### Encryption

**Lesson says:** synced copies are scrambled so the server can't read them.
**Supported by:** the FAQ, the security page, and the architecture notes, which say this is always on.
**Conflict:** the introduction page and the April 2026 launch post call it optional. The architecture notes explain that an old on/off setting was removed.
**Correction:** some details stay readable, and an organization can hold a recovery key. See edits 2 and 3.
**Limit:** this protects the stored copy only. It says nothing about messages on their way to a model. See the next section.
**Also true, not in the lesson:** the copy on your own device isn't protected by this encryption.
**Open:** not observed. No account was used.

### Messages passing through a Thunderbolt server

**Lesson says:** in the signed-in browser version, the message passes through your Thunderbolt server, which doesn't store your key.
**Missing from the lesson:** whoever runs that server can read prompts, replies and attachments as they pass through. The desktop app has the same exposure with Use Cloud Proxy on, except for models on the same computer. See edit 6.
**Exception:** models marked Private. The request is locked before it leaves the device.
**Supported by:** the security page and the Chat guide.
**Open:** not observed. No server was used.

### Tool permissions

**Lesson says:** connected tools run without asking each time. Outside agents ask.
**Supported by:** the Connections guide.
**Exceptions found in the documentation:** Thunderbolt's own agent does ask before deleting a skill and before acting inside a mini app. The lesson speaks of connected tools, so it stays accurate.
**Open:** no MCP server was connected. How Google and Microsoft connections behave when changing data wasn't checked.

### Outside agents

**Lesson says:** they bring their own model and tools, and receive your skills and project instructions.
**Supported by:** the Connections, Skills and Projects guides.
**Exceptions:** Office skills and your organization's skills aren't passed on, and some organization-provided agents take no personal skills. This is detail for the notes.
**Correction:** they receive the chat you hand over. See edit 4.
**Open:** no outside agent was connected.

### Conversation history

**Lesson says:** every turn resends the turns before it.
**Supported by:** observation on both routes.
**Correction:** very long chats may be summarized automatically, **depending on the connection**. The architecture notes describe this for the fuller route, starting at about 80% of the model's limit, with some conditions. The source shows that a connection with no key never takes that route, so a local Ollama model set up as in Lesson 3 doesn't get it. See edit 1.
**Also:** files attached to earlier messages are replaced by the text taken from them.
**Open:** summarizing wasn't observed.

### Usage reporting

**Lesson says:** usage events never include what you typed.
**Correction:** too broad. The security page lists two exceptions: the name you type for a custom model, and error reports, which can contain a web address. Prompts and replies are never collected. See edit 7.
**Supported by:** the security page, "Telemetry".
**Open:** not observed.

## Documented only

Desktop and phone apps, Ollama, paid providers, voice, syncing, devices, Private models, usage reporting, the Use Cloud Proxy setting and web search.

## Where official sources disagree

| Topic | One says | Others say | Chapter follows |
| --- | --- | --- | --- |
| Do individuals need a server? | Introduction: yes | Standalone notes and the app: no | The app |
| Is synced data always encrypted? | Introduction: optional | FAQ, security page, architecture notes: always | The majority, which includes the most detailed source |
| Where do you add a model? | Customize: provider and key on the Models page | The app: Connections, then Models | The app |

## When to check again

At each new Thunderbolt release that changes setup, agents or memory, and always before publishing publicly.
