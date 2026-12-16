# Module 04 — Threading, validation and contribution

## Lesson 11.7 — Design explicit parent-child context boundaries
### Objectives
80 minutes. Plan I02 and understand I03 as a follow-up. Distinguish relationship metadata, context snapshots and reporting.
A proposed child thread has its own stable conversation identity and references an explicit parent conversation and source message. The reference describes provenance, not automatic permission to read the parent. A snapshot contains a selected set of context at creation; a live reference may change when parent messages change. An explicit snapshot is easier to reason about and reproduce, but can become stale; a live reference can leak unexpected content.
![Proposed parent-child conversation relationship](../../assets/diagrams/proposed-child-thread.svg)
This is an independent design proposal. It is not the upstream storage schema.
For I02, define the behavior for parent edits, deletion, child deletion, missing source message, import/export and synchronization. Do not silently copy attachments, secrets, later parent messages or unrelated chats. I03 may later add reviewed report-to-parent action with source provenance, but no automatic merge.
Example: create a security review child from a specific synthetic project request. The child receives only approved task context, works independently and returns a user-reviewed summary. The parent history stays unchanged until the owner deliberately inserts the report.
### Trade-off
Storing links alone is not context transfer. Copying entire history is not permission management. Define exactly what crosses the boundary and when.

## Lesson 11.8 — Test a fork and write optional D06
Before coding, establish a pinned, reproducible baseline in a separate approved repo or local checkout. Preserve the MPL-2.0 and dependency notices. Read the upstream contribution conventions, sync schema constraints, testing guide and security reporting policy. Use synthetic accounts, no private provider credentials in code, and no paid service.
A test matrix should cover independent send and cancel, streaming ownership, draft preservation, reload, missing parent, deletion, authorization, context isolation, migration and import/export, desktop/mobile layout, keyboard access, and the existing chat flow. Add regression tests for failure cases rather than only the happy path. Record failures and never weaken tests to create a green result.
Maintain a fork by recording the upstream base, keeping changes small, reviewing upstream diffs, resolving conflicts deliberately and rerunning regressions. Do not publish a fork or upstream contribution without explicit approval. Security findings follow the upstream private reporting policy, not a public issue.
### D06 optional case study
Use the [innovation backlog](../../docs/INNOVATION_BACKLOG.md) acceptance criteria. Describe observed problem, alternatives, requirements, proposed architecture, actual implementation if any, tests, sanitized evidence, measured baseline and prototype results, limitations, personal contribution and AI assistance. Separate proposal from shipped functionality. The present lesson authoring includes no implementation and no metrics.
### Takeaway
D06 is a separate extension. Stop before speculative engineering displaces the original portfolio.

## Exercise 01 — Apply and explain
1. Specify a proposed child-thread data contract and the context fields allowed to cross the boundary.
2. Design failure tests for cancellation, deleted parent and unauthorized context transfer.
3. Explain a safe fork-update process and how you would report a security issue.
4. Outline your D06 case study, labeling every item that still needs implementation or evidence.
