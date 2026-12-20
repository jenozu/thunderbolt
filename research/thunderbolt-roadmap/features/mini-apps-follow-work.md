# RM-03 — Mini apps that follow your work

## Plain-language explanation
A mini app is a small web application that opens beside a Thunderbolt chat, such as a document editor or a financial model. This roadmap item would let people ask about exactly the part they are looking at, such as a selected paragraph, and have the agent understand what changed since the previous message and use the tools the app itself provides.

## User problems addressed
- Describing what is on screen in words is slow and imprecise.
- After editing in the app, the agent may answer from an outdated picture of it.
- Agents cannot act inside apps unless the app exposes tools.
- People lose track of which edits the agent made versus their own.

## Practical use cases
- Select a paragraph in a document app and ask for a tighter rewrite of only that paragraph.
- Change an assumption in a finance model and ask what moved, without restating the change.
- Ask the agent to apply a change through the app's own tool rather than pasting text back.

## Existing Thunderbolt capabilities
- **Upstream:** a mini app is an ordinary web app embedded in a frame; it publishes context the chat can read, exposes WebMCP tools the model can call, and can let the user point at one of its elements ([miniapps/README.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/miniapps/README.md)).
- **Upstream:** on every send the host reads the frame and adds the current view to the volatile part of the system prompt; stale context results in history are replaced with a placeholder so the request carries one current description; app text is fenced as untrusted ([mini-app-context-note.ts](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/mini-apps/mini-app-context-note.ts)).
- **Upstream:** an SDK, a starter template and a finance sample live under `miniapps/`; the host side includes approval prompts, a registry and a chat split view under `src/mini-apps/`.
- **Upstream:** a detailed architecture document covers the three-party interface between model, Thunderbolt and app, and its trust boundaries ([mini-apps.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/mini-apps.md)).
- **Not found:** a record of what changed in the app between turns (a delta), as opposed to the current snapshot.
- **Planned:** selection-aware questions, change awareness and app tools (official roadmap, Q1 2027).

## Relevant competing implementations
Unverified in this checkpoint.
- Editor-embedded assistants commonly act on the current selection.
- MCP Apps and similar proposals let tools return interactive interfaces; the upstream architecture document explains why Thunderbolt chose its own embed path.
- Collaborative editors expose change history that assistants can summarise.

## Technical feasibility
High feasibility: the hardest pieces (embedding, trust boundaries, context, tools, pointing) are implemented upstream. Change awareness can be built on the per-send snapshot by keeping the previous snapshot and computing or requesting a delta. Selection is close to the existing point-at-element mechanism. The work is mainly contract design between host and app, plus limits on size and token cost.

## Proposed architecture
Proposed, not Thunderbolt's architecture. Extend the app-to-host context contract with an optional `revision` identifier and a `changesSince(revision)` capability that the app implements, because only the app understands its own semantics (a cell recalculation versus a typo). If the app does not implement it, the host falls back to a bounded structural diff of consecutive snapshots. A `selection` field carries the user's current selection with a stable element reference. The volatile system note then contains: current view, selection, and a short change summary since the last send, all fenced as untrusted. Agent-made changes are tagged by the tool call that produced them so the summary can separate "you changed" from "the agent changed".

## Dependencies and prerequisites
- SDK versioning so older apps keep working (a protocol version check already exists in the source).
- Token budget for context notes.
- Command review (RM-10) for app tools that make irreversible changes.

## Security, privacy and permissions
- App content remains untrusted and fenced; a change summary is still app-supplied text.
- Selection and change data stay in the request; they are not persisted, consistent with the current volatile note design.
- App tools that write should go through approval rules.

## User experience considerations
- Show the user what the agent will receive (selection chip, "3 changes since your last message").
- Let the user exclude the app view from a message.
- Distinguish agent edits from user edits visually in the app.

## Master Harness connections

- Limited relevance. HP-06 supports sending changes instead of repeating unchanged content.

## Implementation phases
1. Selection field in the context contract, using the existing pointing mechanism.
2. Host-side bounded diff between consecutive snapshots.
3. Optional app-implemented `changesSince` in the SDK and finance sample.
4. Attribution of agent versus user changes.

## Acceptance criteria
- A question about a selection uses only that selection, verified in the outgoing request.
- After an edit, the next request includes a change summary that matches the edit.
- Apps without the new capability behave exactly as today.
- Context notes stay within a defined token budget.

## Testing and verification
Extend the existing mini-app context-note and context-tool tests; SDK contract tests for old and new protocol versions; injection tests where app text resembles instructions; token-budget tests with large views; browser tests with the finance sample.

## Prototype and demonstration opportunities
- R3 candidate: a fork-free demonstration using the public mini app template and finance sample to show selection plus change summary, run locally against a synthetic dataset. Requires a local upstream build (not yet done).
- Write-up of the delta contract with sequence diagrams.

## Education and onboarding
- Tutorial: build a mini app that exposes a tool and a selection.
- Explainer: how the agent sees your mini app, and what it cannot see.
- Developer guide for the change-summary contract.

## Research notes, sources and open questions
- Does the roadmap expect host-computed deltas or app-provided change summaries?
- What is the token budget for the volatile note today?
- Is document selection intended for a specific first-party app?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [mini-apps.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/mini-apps.md), [mini-app-context-note.ts](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/mini-apps/mini-app-context-note.ts).
