# Thunderbolt — Product Ideas & Opportunities

Owner: Andel O'Bryan | Created: 2026-12-16 | Status: living idea register

## Purpose

Capture firsthand frustrations, feature ideas and design opportunities from everyday AI use so they can be revisited without searching long conversations. This is an idea library, not a development commitment or a list of shipped Thunderbolt capabilities. Keep entries short and stable; link detailed specifications rather than duplicating them. Preserve the original learning curriculum and optional D06 portfolio direction.

Related: [Innovation backlog](INNOVATION_BACKLOG.md) · [Custom workspace specification](CUSTOM_WORKSPACE_SPEC.md) · [Master checklist](MASTER_CHECKLIST.md).

## Ideas from the workspace design conversation

| ID | Idea | Problem / desired outcome | Status |
|---|---|---|---|
| I01 | Split-screen conversations and tabs | Keep multiple independent chats open, with drafts, resizing and pinning, instead of repeatedly switching tabs. | Proposed |
| I02 | Parent-child threads | Branch from a message and explore a smaller assignment without cluttering the main conversation. | Proposed |
| I03 | Context inheritance and reporting | Share explicitly scoped context and return reviewed findings to the parent without manual copying. | Proposed |
| I04 | Transparent project memory | Inspect project facts, decisions, context sources and boundaries; resume without reconstructing history. | Proposed |
| I05 | Cross-provider agent orchestration | Let GPT/Codex and Claude/Claude Code exchange structured assignments and reports in one workspace, with a persistent lead and bounded permissions. | Proposed |
| I06 | Project-first command centre | Reuse Voyages roadmap parsing and Master Harness task/policy concepts to show milestones, dependencies, current tasks, blockers, evidence and approvals. No pirate/island visual required. | Proposed |
| I07 | Reusable workflows | Reuse versioned delegation, verification and handoff patterns instead of repeating prompts. | Proposed |
| I08 | Custom UI | Build a clear, accessible workspace suited to everyday development. | Proposed |
| I09 | Clickable task-linked conversations | Click A04/B08-like task bars to open an associated conversation on the right of the pinned orchestrator, or detach to a second monitor; retain session history and task identity. | Proposed |
| I10 | Weighted progress and telemetry | Show project, phase, task and sidebar bars, raw counts, each task's percentage-point contribution, verified credit, scope-aware history and activity. | Proposed |
| I11 | Conversation portability and export | Download actual readable chat content as TXT, Markdown or PDF, with or without attachments; avoid dependency on inaccessible share URLs. | Owner-requested; future implementation |
| I12 | Scope Guardian and intelligent idea prioritization | Detect sustained project drift, evaluate new ideas against release goals and preserve future opportunities without suppressing creativity. | Standalone draft PR #8; native integration deferred |

| I13 | Structured conversation naming and retrieval | Name agent chats using canonical phase/task IDs, group by named phase, retain stable references and find past work reliably through indexed metadata and accessible text. | Manual standard available; native implementation deferred |

All thirteen ideas have individual detail sections below. The [workspace specification](CUSTOM_WORKSPACE_SPEC.md) is the detailed engineering design; the [innovation backlog](INNOVATION_BACKLOG.md) holds priority and restart gates. As of the 2026-12-16 workstream closure, W05 is maintenance/capture only and W09–W11 implementation is deferred under [Project Focus](PROJECT_FOCUS.md). All entries are proposed independent improvements, not verified upstream omissions or shipping claims. The owner described friction based on personal experience; investigate existing Thunderbolt capabilities before building.

## I01 — Split-screen conversations and tabs

Keep the master coordinator pinned while opening a worker conversation beside it. Each pane has independent drafts, scroll state, message streaming, cancellation and errors. Allow resize, pin, reorder and close without deleting sessions. A usable single-pane fallback and restart recovery are part of the first proposed demonstrator.

**Target:** H1, after H0 architecture and local baseline validation. See [workspace specification](CUSTOM_WORKSPACE_SPEC.md) and [first demonstrator acceptance criteria](INNOVATION_BACKLOG.md).

## I02 — Parent-child threads

Start a named child from an explicit parent message and retain stable parent/message identity, independent subsequent history and a scoped context snapshot. Keep exploration separate from the main conversation. Do not silently inherit unrelated context or automatically merge histories.

**Target:** H1 with I01. See [workspace specification](CUSTOM_WORKSPACE_SPEC.md).

## I03 — Context inheritance and reporting

Allow an explicitly selected context snapshot and a reviewed report-to-parent action. Preserve source thread, relevant message references and evidence; do not overwrite earlier messages. The owner reviews what crosses provider or project boundaries.

**Target:** H1 follow-up and H5 handoff proof. See [workspace specification](CUSTOM_WORKSPACE_SPEC.md).

## I04 — Transparent project memory

Make project goals, decisions, evidence, approved scope and selected context visible and traceable. Resume from authoritative project files and durable session links, not AI recollection alone. Keep one canonical task source per project and separate projects/providers.

**Target:** H2 read model, later persistence and integration. See [workspace specification](CUSTOM_WORKSPACE_SPEC.md).

## I05 — Cross-provider agent orchestration

Replace manual copying between coordinator and worker with a bounded assignment/report exchange. Route through supported provider adapters (candidate ACP transport; MCP for tools/resources, not a complete orchestration engine). A first proof uses two supported agents, one task and one returned report; keep manual or assisted approval, provenance, isolated branches, budget/turn/time limits, cancellation and loop prevention. No automatic merge or assumption of consumer chat access or transferable subscriptions.

**Target:** H5 after verified sessions and task linkage; H6 adapts Master Harness policies. See [workspace specification](CUSTOM_WORKSPACE_SPEC.md).

## I06 — Project-first command centre

Show named phases, task dependencies, ready/active/blocked/review states, approvals, decisions and evidence rather than requiring endless chat scrolling. Reuse candidate Voyages checklist logic and Master Harness task contracts through adapters, not a wholesale merge. The treasure-map visual is optional; initially use a simple read-only dashboard with explicit source revision and freshness.

**Target:** H2 after H0 and stable task identity. See [workspace specification](CUSTOM_WORKSPACE_SPEC.md).

## I07 — Reusable workflows

Capture versioned, user-approved assignment, build, independent review, deterministic checks and handoff patterns. Preserve human gates, default-branch policy and least privilege. Autonomous execution is optional, bounded and explicitly approved; no paid services without permission.

**Target:** H6–H7, after the simple H5 handoff demonstration. See [workspace specification](CUSTOM_WORKSPACE_SPEC.md).

## I08 — Custom UI

Use a calm, accessible desktop workspace with keyboard navigation, clear labels, sensible panel sizes and optional visual identity. Prioritize functionality and avoid adding unrelated controls to the Learning Hub.

**Target:** incremental alongside approved workspace stages, not a separate active redesign. See [workspace specification](CUSTOM_WORKSPACE_SPEC.md).

## I09 — Clickable task-linked conversations

Select a roadmap task to open its existing session beside the coordinator, or explicitly create/link one if absent. Support role-specific sessions, tab persistence, a stable task/session binding and future detachable windows for dual monitors. Closing a pane is not deletion; opening the same task does not create duplicate sessions or dispatch work.

**Target:** H2/H4, with I13 identity foundations in H1. See [workspace specification](CUSTOM_WORKSPACE_SPEC.md) and [conversation naming standard](CONVERSATION_NAMING_SPEC.md).

## I10 — Weighted progress and telemetry

Show raw task counts and separately calculated weighted completion at project, phase and task levels. Expose each task's maximum and earned percentage-point contribution, verified evidence, reopening and revision-aware history. No double counting parent/child tasks or credit from AI claims alone. Complexity is a possible estimate input, not measured effort. Show scope changes separately from completed work.

**Target:** H3 after the H2 canonical read model. See [workspace specification](CUSTOM_WORKSPACE_SPEC.md).

## I11 — Conversation portability and export

### Observed problem

The owner frequently transfers work between AI platforms. A share link often cannot be opened or read by the receiving LLM. Copying long conversations manually is inconvenient and can omit formatting, code, files or context. The user wants a simple export of the conversation itself, not a link that requires access to the originating service.

### User requirements

- Export a conversation in plain text (.txt), Markdown (.md), or PDF (.pdf).
- Explicit choice to include or exclude attachments; the exported content should remain readable without visiting a private share link.
- Simple, discoverable interaction in the future customized Thunderbolt app.

### Proposed UX and scope

A conversation menu action called Export conversation opens a small dialog. Choose format (Markdown / Plain text / PDF), scope (full visible conversation by default; selected messages or linked threads optional later), and Include attachments (off by default as a privacy-preserving proposal). Show a brief preview of what is included or omitted, export locally, and provide Copy as Markdown / Copy as plain text as optional shortcuts. No automatic publishing or upload to another AI provider.

### Proposed export contract

| Format | Output |
|---|---|
| TXT | UTF-8 transcript, clear role labels and message boundaries; code and URLs readable as text. |
| Markdown | UTF-8 transcript with headings, message roles, fenced code, tables, citations/links and attachment references where representable; preferred for cross-LLM handoffs and Git. |
| PDF | Selectable/searchable text, readable page layout, code/table handling, embedded supported images when selected; not screenshots of the entire chat. |

For attachment-free export, generate the selected single file and omit binary attachments; preserve an optional clearly labeled omission list (avoid sensitive filenames if redacted). When attachments are included, bundle the transcript with accessible original files in a ZIP with a relative attachments/ folder and manifest mapping files to messages; a PDF can additionally embed supported images where practical. Do not silently imply that arbitrary original files can all be embedded in a PDF. ZIP is a proposed packaging choice, not a required fourth transcript format. Handle duplicate filenames, missing/inaccessible/expired attachments, size limits, generated files, unsupported media, Unicode and failed downloads explicitly. Never invent a missing file or substitute a private URL as if it were portable content.

Retain title, message order, visible roles (user, assistant, visible tool output only if selected and authorized), available timestamps, and provider/model when known. Preserve readable code, tables, links and supported math. Distinguish visible transcript from hidden system instructions, private reasoning, credentials, unrelated project memory and inaccessible provider data: do not export the latter. Avoid following arbitrary attachment links or including unrelated files. Use preview/redaction options for sensitive content and metadata; do not expose access tokens in exported URLs or manifest. Keep output local and user-initiated; private by default.

### Future enhancements (not required for first release)

- Export only selected messages, date range, a child thread, or a chosen project bundle.
- Structured JSON exchange with schema version, thread links and stable IDs for re-import; do not assume other AI apps support native import.
- Optional portable handoff summary alongside the complete transcript, clearly distinguished from source content; no silent summarization or truncation.
- Export task context, decision records and linked evidence selectively.
- Redaction preview, optional metadata controls, reproducible naming and bulk archive export.

### Acceptance criteria

- [ ] Inspect upstream conversation storage, accessible attachment APIs, permissions, existing export paths and licensing; scope support to available data and supported providers.
- [ ] Export the same synthetic multi-turn conversation as TXT, Markdown and searchable PDF; preserve order, roles, multiline code, Unicode, tables/links as supported and explicit omission notices.
- [ ] Verify attachments-off produces no binaries; attachments-on produces a self-contained package with safe relative paths, manifest and accessible original files.
- [ ] Handle missing attachments, unsupported content and failures with accurate warnings; no silent truncation or unintended external upload.
- [ ] Verify selected scope and redaction; exclude hidden/private instructions, secrets and unrelated sessions.
- [ ] Open outputs locally without authentication to the original AI platform and test importing readable text/Markdown and PDF into supported receiving LLM workflows where authorized. Do not guarantee every provider accepts every format, size or attachment type.
- [ ] Test large transcripts, filename safety, path traversal prevention, generated artifacts, PDF text extraction, page breaks and accessibility; measure manual copy/paste saved on a fixed synthetic handoff.
- [ ] Record implementation limitations, test results and a sanitized portfolio demo.

Suggested implementation order: TXT and Markdown without attachments; optional attachment packaging; PDF rendering and layout; optional selected scope/import/handoff enhancements. This is a proposed later workstream, not an authorization to build now.

## I12 — Scope Guardian and intelligent idea prioritization

### Motivation

Help users finish the original project without losing creative ideas. The guardian is an optional advisory companion, not an authority over the owner.

### Proposed experience

Evaluate new ideas against goals, urgency, user value, effort, dependencies, risk and opportunity cost. Recommend include now, next release, Ideas Lab or separate exploration; request review when uncertain. Suggest the next ready task. Use event-driven checks, Off, Passive, Balanced, Strict focus and Brainstorming modes, cooldown and snooze. Respect intentional exploration. Require owner approval for scope changes and never silently alter the plan or progress.

### Implementation

Start with a standalone local engine, CLI/demo, synthetic scenarios and read-only Master Harness adapters. Integrate with native Thunderbolt sessions later when supported interfaces exist. See the [Scope Guardian specification](SCOPE_GUARDIAN_SPEC.md) for requirements and acceptance criteria.

## I13 — Structured conversation naming and retrieval

### Motivation

Long histories and generic titles make past conversations difficult to find. Use named phases and stable task IDs as a foundational navigation and reference system.

### Proposed experience

Automatically suggest titles such as A04 — Contextual Runtime or B08 — Windows Acceptance when assigning work. Keep the coordinator pinned, group conversations by named phase and task, and link reviews and fixes to their original assignment. Search exact IDs, titles, aliases, metadata and authorized transcript text. Preserve stable conversation references even when titles change. Reuse the original roadmap IDs rather than inventing a second scheme.

Read the [Conversation Naming & Retrieval specification](CONVERSATION_NAMING_SPEC.md) for the manual naming standard, agent instruction, search design and acceptance criteria.

## Learning Hub integration — owner-approved Ideas Lab

The Learning Hub is for studying Thunderbolt; the ideas register is for future product design. Avoid mixing ideas into lessons, official docs, library navigation or learning completion counts.

Recommended approach: a single secondary navigation link labelled Ideas Lab (or Innovation), leading to its own compact page with a searchable list of short idea cards/rows, tags (Workspace, Orchestration, Progress, Portability), status and optional priority. Clicking an entry opens detail in a separate view or collapsible panel; link the canonical repository specification and related lessons only where useful. No additional dashboards or idea cards on the learning homepage by default. Keep learning and innovation progress separate. Start read-only and GitHub-backed; the repository remains the source of truth, with one record per ID. Use explicit metadata and build validation if the list is later rendered in the protected Learning Hub. Ensure private deployment protection still covers any new route and data asset. Do not add a second database, editing UI or public feed for the first version.

Alternative: one lightweight link under an existing Resources/More area that opens this GitHub document, requiring no new app route. Owner selected the dedicated Ideas Lab page on 2026-12-16. The implementation is read-only, generated from this register; detailed workspace specifications remain linked. No underlying proposed feature is implemented by displaying its idea.

## Workstream checkpoint — 2026-12-16

The owner approved closure of the innovation-design workstream for now. This read-only Ideas Lab is an index of proposed opportunities, not a new implementation queue. Preserve the standalone Scope Guardian prototype on [draft PR #8](https://github.com/jenozu/thunderbolt/pull/8) under its separate workstream; native integration is deferred. Use the manual conversation naming standard immediately. No new workspace implementation is authorized.

When the owner reopens Track B, start with H0 architecture, license, session storage/attachment boundaries, window lifecycle, supported provider authentication and reproducible isolated baseline. H1 (split panes, child threads and stable naming/session identity) is the first implementation candidate only after H0 is accepted. Export (I11), task-linked navigation, orchestration and later enhancements remain separate gated work. See the [backlog restart plan](INNOVATION_BACKLOG.md) and [portfolio-first focus](PROJECT_FOCUS.md).

## New idea intake

Append a stable ID, date, title, observed pain point, proposed outcome, category, status, owner priority (if given), acceptance criteria and links to detailed design/evidence. Mark assumptions and feasibility separately. Keep this register as a concise index; move substantial specifications to linked docs. Preserve earlier IDs and do not mark ideas implemented without evidence.
