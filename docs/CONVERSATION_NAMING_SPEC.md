# I13 — Structured Conversation Naming, Phases & Retrieval

Owner: Andel O'Bryan | 2026-12-16 | Status: owner-requested; proposed standard and future harness capability

## Motivation

The owner manages many parallel agent conversations across projects and has difficulty locating earlier discussions via general AI chat search. Existing useful examples include C03 - Runtime Performance Preparation, B06 / P04-C - Chart Synchronization Preparation, C01 - Strategy Owner Decisions and MASTER - Trading Project Coordinator. Preserve meaningful phases, task identifiers and descriptive titles so work can be found, cited, resumed and handed off without reconstructing it from chat history.

## Naming standard (usable manually today)

Recommended display title: [canonical phase/task ID] — [specific task name] — [role or attempt, only if useful]. Keep existing project numbering schemes (A04, B08, C03, P04-C, etc.); never infer a phase merely from an ID prefix if the project defines it differently. Use the authoritative roadmap's phase names and IDs. In a project folder, the project name need not be repeated; global index/export titles include project identity. MASTER — Project Coordinator is a reserved convention per project, not a global unique ID. Exploratory threads may use a distinct LAB/EXP identifier without counting toward release progress. Existing conversations can be linked manually; never rename them silently.

Examples: A04 — Contextual Runtime; A04 — Contextual Runtime — Review; A04 — Contextual Runtime — Fix 01; B08 — Windows Acceptance; C03 — Runtime Performance Preparation. A cross-task conversation can display B06 / P04-C — Chart Synchronization Preparation while carrying both canonical links. Use exact task ID, descriptive task title and assigned role in new agent prompts and handoffs. Do not create new task IDs or alter scope just to name a chat.

Copyable instruction for current projects:

> Name this conversation: "[TASK ID] — [Descriptive task name]".
> Use the existing project phase/task identifiers from the authoritative roadmap. Include the project, phase, task ID, assigned role and parent/coordinator reference in your first assignment acknowledgement and final handoff. If you cannot rename the conversation, output the exact intended title so I can rename it manually. Do not invent task IDs.

## Native harness design

Automatic title suggestion at assignment creation, based on canonical task data. Owner can customize before creation or rename later. Stable opaque conversation ID is independent of mutable title; task and phase IDs, provider session ID, project ID, release revision, linked task IDs, role, parent conversation/message reference, timestamps, status, aliases/title history, last checkpoint, decisions and source references are structured metadata. Multiple sessions can link to one task; one session can link to multiple tasks with a primary task. Keep earlier aliases searchable after rename or archival. Do not create duplicate conversations when opening an existing task; new sessions are explicit and independently identified.

Project sidebar and roadmap provide expandable phase groups, with descriptive phase names, task order/dependencies, status and weighted progress from the authoritative task source. Main coordinator stays pinned. Click a task/conversation to open its existing pane or detach to a second monitor (I09); review, fix and exploration threads remain linked. Group archived sessions separately, with an explicit filter. Do not falsely infer task status from chat names or agent activity.

Search exact task ID (including punctuation and aliases), title, project, release, phase, agent role, status, dates, accessible transcript text, decisions and handoff summaries. Offer combined filters, exact-ID-first ranking, source snippets with message references, scope-aware search and a clear empty or incomplete-index state. Optional semantic search is an enhancement, not a replacement for deterministic identifier/title matching. Only search authorized local/imported conversation content; label metadata-only external links and inaccessible content. Deep links should resolve stable conversation/message IDs, not depend on title or a provider share page. Support copy reference (project / task / conversation / message) and Markdown export of a conversation index plus linked accessible transcripts (I11). Do not promise access to existing consumer histories or titles when no supported integration exists.

Master Harness: derive phase/task labels from approved Taskmaster data, include stable conversation references in assignment/report envelopes and work logs. Voyages: derive from explicit checklist IDs and named milestones, flag ambiguous legacy IDs. Scope Guardian: use the canonical phase, release and task association for evaluation; a rename does not change scope. No automatic external repository mutations or unapproved model usage. Respect local/project permissions, deletion, retention, and privacy of indexed content; no raw secrets or private cross-project search leakage.

## Acceptance criteria

- [ ] Given a project/phase/task fixture, create a deterministic descriptive title using its actual IDs and preserve owner edits.
- [ ] Open an existing linked task session without creating a duplicate; support multiple role-specific sessions and cross-task linkage.
- [ ] Group conversations by named phase and task; keep coordinator pinned; support side pane and stable deep links where native interfaces exist.
- [ ] Find exact ID A04/B08/C03, title terms and prior aliases, including after renaming and restart. Distinguish task identities across projects.
- [ ] Search accessible transcript/decision/handoff text with source snippets, combined filters and explicit missing/unindexed indicators.
- [ ] Export a portable index and references without hidden context, credentials or unrelated private files; unavailable external history remains unavailable.
- [ ] Test collisions, renamed/archived sessions, deleted sources, ambiguous legacy IDs, multiple sessions, permissions, missing provider data and restart recovery.
- [ ] Demonstrate time-to-find and resume using synthetic project data; compare exact-ID retrieval with manual scrolling without inventing measurements.
- [ ] Integrate through verified task/session interfaces; keep original roadmap IDs and progress denominators unchanged.

Treat naming and structured metadata as part of the first task-linked workspace design, not a late cosmetic retrofit. Full transcript indexing and cross-provider session navigation depend on available authorized data and native integrations. No native feature or external chat renaming is implemented by this document.
