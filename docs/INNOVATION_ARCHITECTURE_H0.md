# W09–W11 / H0 — Innovation architecture and feasibility
Research checkpoint: 2026-12-17. **Documentation only; no implementation authorization.**

## Governance and evidence
The authoritative [Project Focus](PROJECT_FOCUS.md) keeps the feature freeze active and D01–D05 ahead of optional D06. The [Innovation Backlog](INNOVATION_BACKLOG.md), [Custom Workspace Specification](CUSTOM_WORKSPACE_SPEC.md), [Conversation Naming Specification](CONVERSATION_NAMING_SPEC.md), and [Product Ideas](PRODUCT_IDEAS.md) govern these proposals. This checkpoint does not authorize a fork, source modification, external calls, model spend, deployment, or merge.

Pinned read-only GitHub revisions inspected:
- Upstream [thunderbird/thunderbolt](https://github.com/thunderbird/thunderbolt/tree/109590d1e66521391ab2a577c8948a5a46285920): `109590d1e66521391ab2a577c8948a5a46285920` (2026-12-17 UTC).
- [Voyages, implemented in jenozu/roadmap](https://github.com/jenozu/roadmap/tree/9bc013c0881dd950e1bd6a98e2ad5e58e2608895): `9bc013c0881dd950e1bd6a98e2ad5e58e2608895`.
- [Master Harness](https://github.com/jenozu/master-harness/tree/9d52e9cfe8e63e5de023cb5836416d11ef638414): `9d52e9cfe8e63e5de023cb5836416d11ef638414` (private; maintain access controls).
- Learning Hub main observed at `5b154466b2be8ca0ccb47f7f40c028bb5a4a7dc4` (2026-12-17 UTC). Read-only review only, not a release audit.

Evidence level: reviewed upstream README, AGENTS.md, LICENSING.md, architecture/development subsystem documentation and concrete source paths including `src/chats/chat-store.ts`, `src/chats/detail.tsx`, `src/chats/chat-instance.ts`, `src/dal/chat-threads.ts`, `src/db/tables.ts`, `src/search/registry.ts`, `src/dal/archive-format.ts`; reviewed Voyages roadmap parser/diff/link sources and Master Harness task schema/runner. **No local build, full test suite, runtime demo, live provider sign-in, or cross-provider compatibility tests were performed.** Claims below distinguish documented capabilities from unvalidated integration proposals.

## Upstream facts and reuse boundaries
| Area | Observed upstream foundation | Gap/risk for proposed customization |
| --- | --- | --- |
| UI/runtime | React 19/Vite, Radix, Zustand and per-thread AI SDK Chat instances; Tauri desktop/mobile; `src/chats/detail.tsx` and `src/chats/chat-store.ts`. | A chat UI reads a *current* session, so rendering two panes needs explicit session scoping, hydration ownership and independent composer/permission-dialog routing. Do not merely duplicate the current route. |
| Thread persistence | `chat_threads` rows in local SQLite/PowerSync; ID-based chat messages; soft deletion; per-thread ACP session id. New thread row is lazily persisted on first saved message (`src/dal/chat-threads.ts`). | Parent-child conversation relation is not equivalent to `chat_messages.parent_id` (message hierarchy). Define a separate thread-edge contract; persist pre-send child identity/drafts safely. |
| Agent protocols | Built-in chat, managed agents and remote ACP; ACP adapter multiplexes per-thread sessions and notification routing by `sessionId`. MCP is for tools/resources, not an orchestrator. | ACP capabilities, permissions, provider subscription login, reattachment and cost differ by agent. Never equate ACP support with free access to consumer chat histories or automatic agent-to-agent delegation. |
| Project/search | `projects` and `chat_threads.project_id`, project context, `Cmd/Ctrl+K` local FTS5 search over chats/messages/tasks; existing source and snippets. | Exact canonical task identity, aliases, cross-project ACL checks and task-to-thread edges require explicit schema/adapters. FTS lexical search is not reliable exact-ID lookup alone. |
| Export | **Existing per-chat and full-data v2 ZIP64 backup**, manifest, JSONL rows, optional attachment inclusion, import; `src/dal/archive-format.ts` and `docs/internals/architecture/export-format.md`. | W10 is *not* a new backup feature. Add only readable TXT/Markdown/searchable PDF presentation over authorized locally accessible records, respecting export semantics and file-missing notices. |
| Files | `data-attachment` references; local IndexedDB bytes keyed by UUID; sync transports reference but not binary; archive can package present bytes. | A remote device or provider may lack binaries. Do not promise complete portable files; enumerate omissions. Prevent traversal, secret leakage, excessive memory and unreviewed transfer. |
| Local/sync | Local-first SQLite, encrypted content sync with PowerSync, backend Elysia/Bun/Postgres and Tauri shell; official `make doctor`, `make setup`, `make up`, `make run`. | Build requires Bun, Docker/PowerSync/backend, Rust for Tauri; secrets and operating costs need separate approval. Multi-window write conflicts and sync reconciliation untested. |
| Licensing | [LICENSING.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/LICENSING.md): community under **MPL 2.0**, upstream `admin/` **UNLICENSED (TBD)**, third-party notices retained. | Exclude/circumvent copying `admin/` code; retain notices and source-file MPL obligations; review transitive licenses and redistribution before any fork or distribution. Not legal advice. |

Important correction to earlier assumptions: upstream already supports export **with or without attachments** and supports importing ChatGPT ZIP/JSON in the 2026-12-16 release notes. Do not describe these as missing. This does **not** establish import of a user's cloud consumer history without user-supplied export.

## Proposed architecture (future, not built)
```text
Project/release/task authority
  Voyages Markdown adapter OR Master Harness Taskmaster JSON adapter
       | provenance, revision, inferred-ID warnings
       v
Normalized read-only project/task/evidence model
       | exact project+phase+task IDs; source vs verified state
       v
Workspace coordinator (future separate fork, not Learning Hub)
       |--> Pane registry / selected native thread IDs / per-pane draft state
       |--> Thread-edge store (parent thread + parent message, immutable snapshot)
       |--> Task-session link store (multiple roles, many-to-many links)
       |--> Exact-ID and aliases index -> authorized local FTS transcript search
       |--> Export projection -> TXT/Markdown -> optional ZIP / searchable PDF
       |--> Approval/budget/permissions event ledger
       v
ACP-supported agent adapters / local built-in agent
       | structured assignment + acknowledged report; no direct unbounded loops
       v
Verified evidence and human-approved authoritative task updates
```
Store canonical identities separate from titles: `ProjectRef {sourceRepo, sourceRef, sourcePath, projectId, scopeRevision}`, `TaskRef {projectId, phaseId, canonicalTaskId, sourceRevision, identityConfidence}`, `ConversationRef {opaqueThreadId, provider, providerSessionId?, role, linkedTasks[], aliases[], titleHistory[]}`, `ThreadEdge {childId, parentThreadId, parentMessageId, snapshotId, createdAt}`, `Assignment {idempotencyKey, taskRef, sender, recipient, permissions, budget, branch, revision, status}`, `Handoff {assignmentId, status, reviewedSummary, evidenceRefs[], requestedAction}`. Names are mutable display metadata, not keys. Unsent drafts require persistent local provisional identities and an explicit reconciliation rule on first save. Message-level parent IDs are not thread-level genealogy. Model bindings and external links are capability-scoped, never assumed to expose external history.

Safest boundary: **reuse upstream session, search, archive and attachment primitives in an isolated future fork**, implement task read adapters outside that runtime, reuse policy concepts from Master Harness rather than transplanting a Claude-specific runner. Never expose private GitHub or API credentials in a public browser. If a later optional external database is needed use Neon only, with isolation and permission checks; initial read-only adapters can remain local.

## Feasibility and dependencies (not verified implementations)
| Feature | Feasibility judgment | Dependencies and acceptance gate |
| --- | --- | --- |
| W09 I01 split panes | Plausible, medium/high integration risk, because per-thread state already exists. | H1: 2 independent active sessions and drafts, streaming, stop/error and permission routing; resize, keyboard and mobile single-pane; restart check; native regression. |
| W09 I02/I03 parent/child | Plausible, requires new durable relation and consent model. | H1: branch from a specific message, stable parent+message refs, explicit bounded snapshot; test isolation, deletion/orphan and report preview without history mutation. |
| W09 I05 cross-agent | Protocol foundation exists; high risk, not proven for desired providers. | H5: one permitted ACP-compatible agent-to-agent assignment/report via supervising broker; actual supported authentication, privacy, budget, cancellation, dedup, error and disconnected-agent tests. No auto-merge. |
| W10 I11 portable export | **Existing backup solves data portability;** readable formats are incremental rendering work. | Separate export gate: UTF-8 TXT/MD without attachments first; ZIP with manifest and verified local bytes; then searchable/selectable PDF. Missing files, links, redaction, size and mixed rich content tested. |
| W11 I13 naming/retrieval | Manual convention usable immediately; native identifiers/search extension feasible but unbuilt. | H1 identity foundation; H2–H4 exact task ID resolution, aliases/rename persistence, multi-role links, scoped FTS snippets, explicit inaccessible external histories and deterministic ranking. |

Security/UX risks: per-pane global-current-session bleed; single ACP transport carrying concurrent sessions; lost provisional drafts; child context leaking later parent turns; incorrect task identity from legacy Markdown line numbers; hidden tool/system content in exports; offline attachment gaps; local search indexes built from plaintext; race/double dispatch across windows; unsafe URLs and imported ZIP paths; schema and PowerSync migration compatibility; subscription/auth assumptions and unapproved costs. Use synthetic fixtures, least privilege, user-review on crossings and a documented restoration path. Never infer success from a PR or conversation title alone.

## Reusable module map
- **Thunderbolt**: `src/chats/chat-store.ts` (per-thread state); `src/chats/detail.tsx` and `src/chats/chat-instance.ts` (routing/hydration); `src/dal/chat-threads.ts`, `src/db/tables.ts` (persistent native IDs); `src/acp/` (agent transport); `src/search/{registry,fts-setup,query-plan}.ts` (local search); `src/dal/{archive-format,export}.ts` (existing backup); `src/lib/file-blob-storage.ts` and `src/lib/attachments.ts` (local bytes and visible references); `src/projects/` (membership and scope).
- **Voyages** (`jenozu/roadmap`): `src/lib/roadmap.ts` parses headings/checklists, optional `<!-- task:T001 -->` IDs and source lines; `progress-diff.ts` detects changes (detection timestamps, not authoritative event timestamps); `roadmap-links.ts` resolves safe source links; `voyage-manager.ts` manages browser-local registry. Reuse pure parsing/links via versioned adapter only after license and fixture review. Legacy inferred IDs are unstable; do not use as immutable keys without explicit mapping.
- **Master Harness** (`jenozu/master-harness`, private): `docs/task-schema.md` and `template/.taskmaster/tasks.py` define Taskmaster IDs/dependencies, phase/state, human approval; `template/.taskmaster/run_checks.py` and merge-gate policy provide design precedents. Reuse contracts/verification policy conceptually; do not bundle private code or change merge gates. A Taskmaster numeric ID and a Voyages explicit string ID must remain source-qualified.
- **Learning Hub** (`jenozu/thunderbolt`): documentation/planning source only. No architecture claim that its React/Vercel code is the Thunderbolt upstream client.

## Checkpoint disposition
- [x] Read four requested project documents plus product ideas, upstream architecture/licensing/source excerpts, Voyages parser contracts and Master Harness contracts.
- [x] Pin observed upstream and reusable repository revisions; record capabilities and migration/licensing concerns.
- [x] Propose unified architecture, boundaries, phased acceptance criteria and risk register.
- [ ] Validate live local baseline in an **isolated** checkout: `make doctor`, `make setup`, `make up`, `make run`, two native chats, export and attachment behavior, tests. Not executed here.
- [ ] Verify license/attribution and repository permissions for downstream distribution and each proposed dependency.
- [ ] Test ACP provider authentication/subscription limitations, live concurrency, cancellation and cost on approved test accounts. No live agent or paid provider calls made.
- [ ] Obtain owner-approved *specific* H1 scope and isolated implementation location; feature freeze still active.

**H0 status: research review substantially completed; runtime/build, provider, and downstream license validation remain open. H1 is blocked.** No code, UI or database schema changes, no fork, no new features, no merge, no rollout.

## Coordinator handoff
Recommend marking W09–W11 as **research documented / implementation deferred**, with this file as architecture evidence. Do not count D01–D05 completed. Next owner action remains Phase 1 Session 1–2 / D01–D02. If the owner later explicitly reopens innovation, finish H0's live isolated baseline and license verification first, then approve a narrow H1 only; place provider orchestration and PDF export behind separate gates. PR should remain **draft and unmerged**.
