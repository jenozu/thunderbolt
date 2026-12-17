# Thunderbolt Innovation Backlog — Custom AI Workspace

Owner: Andel O'Bryan | Established: 2026-12-16 | Status: planning

## Vision

Learn Thunderbolt by studying its upstream source and progressively prototyping improvements that make everyday AI work easier. Turn firsthand friction with ChatGPT, Claude and multi-agent development into an independent product-engineering portfolio case study for a potential private presentation to Nat. Use the customized workspace in everyday projects when it is safe and functional.

This is Track B (innovation), alongside Track A (existing guided learning and product education). It complements, rather than replaces, D01–D05 and the original ten-session plan. No job offer, official feature commitment, endorsement or permission to publish is assumed.

See the [custom workspace specification](CUSTOM_WORKSPACE_SPEC.md) for the consolidated owner-endorsed direction, integration with Voyages and Master Harness, task-linked windows, cross-agent orchestration and weighted progress requirements.

For the living idea register and conversation export requirements, see [Product Ideas & Opportunities](PRODUCT_IDEAS.md).

## Proposed backlog

All items are ideas, not implemented or verified capabilities. Complexity and sequence are preliminary until upstream source/build validation.

| ID | Problem | Proposed solution / benefit | Initial complexity | Status |
|---|---|---|---|---|
| I01 | Switching between chats breaks focus | Resizable split-screen conversations, tabs, pinning and independent composers; keep the main project chat visible | Low–moderate | Proposed; first MVP |
| I02 | Side questions clutter the main conversation | Branch from a selected message into a named child thread with parent linkage and independent history | Moderate | Proposed; first MVP |
| I03 | Manual copying loses context and decisions | Explicit context snapshot at branch creation and reviewed report-to-parent action; avoid silent context leakage | Moderate | Proposed; follow-up |
| I04 | Shared project context is opaque | Inspectable project memory, context provenance, decisions and per-thread scope | Moderate–high | Proposed |
| I05 | Multiple AI agents require manual coordination | Assign compatible providers/agents to isolated threads, track progress, review handoffs and optionally create threads from a parent request | High | Proposed |
| I06 | Project tracking is scattered across chats and documents | Native command centre for assignments, dependencies, master checklist, decision log, blockers and handoffs | High | Proposed |
| I07 | Repeated instructions and handoffs consume time | Reusable, user-approved workflows with explicit inputs, steps and outputs | High | Proposed |
| I08 | Generic UI does not match the owner's work style | Custom visual identity, accessible desktop workspace layout and keyboard navigation | Low–moderate | Proposed |
| I09 | Finding task-specific chats requires navigating long conversations | Clickable task bars, persistent orchestrator, task-linked sessions and detachable multi-monitor windows | Moderate–high | Proposed |
| I10 | Task counts hide meaningful project progress | Verified weighted progress, per-task percentage-point contribution, phase/sidebar bars and scope-aware history | Moderate | Proposed |
| I11 | Share links are often inaccessible to receiving AI applications | Export actual conversations as TXT, Markdown or searchable PDF, with optional portable attachments and clear scope/privacy controls | Pending feasibility | Proposed; later feature |
| I12 | Extended exploration and scope expansion impede release completion | Optional Scope Guardian, idea prioritization, focus modes and owner-approved scope proposals | Moderate–high; standalone first | Proposed; [specification](SCOPE_GUARDIAN_SPEC.md) |

| I13 | Generic chat titles and disconnected histories make past work difficult to locate | Canonical phase/task titles, stable session metadata, searchable conversation index and portable references | Foundational metadata; indexing later | Proposed; [specification](CONVERSATION_NAMING_SPEC.md) |

## First demonstrator: side-by-side threaded conversations

Example: a main project coordinator conversation remains open while the owner opens a security, UI design or development child thread in a second pane. Each pane can send and receive independently. Relevant findings can later be deliberately returned to the parent; no automatic merge is assumed for MVP.

Acceptance criteria for I01–I02:
- [ ] Inspect upstream license, build instructions, session model, storage, routing, provider integration and layout architecture; record exact upstream revision and findings.
- [ ] Establish an isolated source fork/checkout, reproducible local baseline and synthetic test project. Preserve existing license notices; do not modify upstream directly.
- [ ] Open two conversations in a resizable desktop layout; change active conversation without losing either pane's history or drafts.
- [ ] Send messages independently; responses, cancellation and errors remain associated with the correct session.
- [ ] Create a named child thread from an explicit parent message; retain stable parent/message identifiers and independent subsequent history.
- [ ] Restore relationships and workspace layout after restart, or document any deliberately deferred layout persistence.
- [ ] Define and test the context boundary (snapshot versus live reference); do not silently share secrets, unrelated conversations or later parent messages.
- [ ] Provide keyboard-accessible controls, a usable single-pane fallback and regression coverage for the existing chat path.
- [ ] Record a reproducible, sanitized before/after demonstration and limitations.

I03 follow-up acceptance: show the source thread and selected summary/report, require user review before sending to parent, preserve provenance, and never silently rewrite history.

## Development sequence

1. Study upstream architecture, license and local build; document provider access and actual supported capabilities.
2. Make minimal UI prototypes and validate layout with real workflows.
3. Implement I01 split-screen/tabs, then I02 parent/child threads; test and demonstrate each independently.
4. Add I03 context inheritance and reporting with explicit consent and isolation.
5. Evaluate I04–I07 only after MVP evidence and feedback; I08 may be developed incrementally. Follow the workspace specification for I09–I10 and the integration sequence.

Keep the learning/portfolio repository as the planning source of truth; choose an isolated implementation repository or fork after license and privacy review. No source fork, provider integration or application code has been created by this planning entry. Open source does not imply free proprietary model access, portable ChatGPT/Claude subscriptions or access to existing chat history. No paid services without approval.

## Portfolio case study (D06 — optional innovation supplement)

Show Nat the problem, rationale, original workflow, concept sketches, architecture and trade-offs, actual changes, tests, sanitized demo and measurable results. Compare tasks using a fixed synthetic scenario: tabs/context switches, manual copy-paste operations, task completion time and user-reported friction. Record baseline and prototype measurements; do not invent benefits. Explain limitations, what the owner personally designed/tested, AI assistance and potential upstream contribution. Clearly label independent work and proposed versus working features.

Keep the original portfolio effort bounded to 15–20 hours initially; substantial engineering is a separately scoped learning/personal-use effort, not a requirement for the original contract pitch. Share privately only with permission, and seek feedback before extensive speculative production.

## Idea intake template

- ID / date / title:
- Observed problem and example:
- Proposed solution:
- User benefit and how to measure it:
- Upstream evidence, dependencies and feasibility:
- Complexity estimate and priority:
- Acceptance criteria:
- Security/privacy and cost considerations:
- Status (proposed / researching / prototyping / implemented / verified / deferred):
- Evidence, decisions and next step:
