# Thunderbolt — Project-First AI Workspace & Cross-Agent Harness

Owner: Andel O'Bryan | 2026-12-16 | Version 0.1 | Status: owner-endorsed product direction; proposed implementation

## 1. Vision and problem

Build an independent customization of Thunderbolt that turns AI conversations into a structured, observable project workspace. The owner currently keeps ChatGPT (project coordinator) and Claude (implementation agent) on two monitors and manually relays assignments, progress, blockers and reports. Long chat histories, disconnected sessions and scattered checklists make it hard to know what has happened or resume work.

The goal: the user supervises the project rather than acting as the communication layer. Open a project and immediately see where it stands, what is next, which agents are working, what needs approval and what evidence supports completion. Conversations are linked to work, not the sole navigation or memory system.

This complements the existing guided learning and portfolio work, including optional D06 for Nat. It is independent, unofficial and not a commitment by upstream or an employment assignment. Do not publish or share without permission.

## 2. Three complementary layers

| Component | Responsibility | Source |
|---|---|---|
| Thunderbolt | Unified AI interface, sessions, tools, panes, external agent connection | [Upstream](https://github.com/thunderbird/thunderbolt) |
| Voyages / Roadmap | GitHub checklist import, milestone/task navigation, progress, activity and source links | [jenozu/roadmap](https://github.com/jenozu/roadmap) |
| Master Harness | Structured planning, agent execution, verification, approvals and persistent state | [jenozu/master-harness](https://github.com/jenozu/master-harness) (private) |
| New integration layer | Provider-neutral routing, task/session bindings, normalized read models, progress accounting, event and approval handling | To design and implement |
| Project repositories | Authoritative requirements, tasks, decisions, branches, PRs and evidence | Configured per project |

Keep existing repositories modular. Reuse tested logic through adapters or extracted modules after compatibility and license checks; do not blindly merge three codebases or copy secrets. The pirate islands/treasure map visual theme is optional and not a requirement. Build a clean, technical, optionally futuristic interface suited to desktop and dual-monitor use. The Learning Hub is a separate application and must remain intact.

### Existing reusable candidates (repository documentation and file structure reviewed 2026-12-16)

- Voyages uses Next.js/React/TypeScript. Candidate modules: `src/lib/roadmap.ts`, `progress-diff.ts`, `github.ts`, `roadmap-links.ts`, `voyage-manager.ts`. Its [roadmap contract](https://github.com/jenozu/roadmap/blob/main/docs/ROADMAP_CONTRACT.md) specifies supported headings, checklist items, explicit optional task IDs and source-backed instructions. Fenced code is ignored. Completion derives from source checkbox state, not arbitrary commits. Read-only public GitHub import and polling currently exist; private access, shared persistence, write-back and signed webhooks are future work. Local detection history is not an immutable event log.
- Master Harness is Claude Code-oriented. [Architecture](https://github.com/jenozu/master-harness/blob/main/docs/architecture.md) and [task schema](https://github.com/jenozu/master-harness/blob/main/docs/task-schema.md) define lead → phase-runner → builders, complexity-based escalation, read-only verifier/reviewer, deterministic allowlisted checks and safe merge gates. Key files: `.taskmaster/tasks/tasks.json`, `.taskmaster/docs/prd.md`, `.claude/rules/memory.md`, `.taskmaster/docs/manual-checks.md`, `TASKS.md` (generated), `.taskmaster/tasks.py`, `.taskmaster/run_checks.py`, `.claude/scripts/merge_gate.py`. Current runner is largely sequential and Claude-specific; cross-provider/parallel execution needs explicit adaptation. Preserve dependency, human confirmation, verification and default-branch policy semantics.
- Thunderbolt external agent/session integration and layout are promising foundations. Validate exact upstream revision, supported ACP capabilities, session lifecycle, window management, authentication and license before implementation. ACP is a candidate agent transport; MCP is a candidate tool/resource integration, not itself a complete orchestration engine.

## 3. Workspace interaction requirements (I01, I02, I06, I08, I09)

Project dashboard is the default project home, with optional direct conversation entry. Display overall progress, phases, ready/active/blocked/review/verified tasks, dependencies, current focus, agents, pending human approvals and recent evidence. Support list/checklist, phase/timeline and dependency views without requiring a map metaphor.

Keep the main orchestrator pinned in the left/central chat pane. Open a task's associated conversation to its right, like the Claude Code thread interaction the owner demonstrated. Independent composers, scroll positions, drafts, streaming, cancellation and errors; resizing and collapse without losing state.

| Interaction | Expected outcome |
|---|---|
| Single-click task bar (e.g. A04 or B08) | Focus existing task session in right pane; if absent, show a create/link-session action |
| Double-click / expand | Full task workspace, with return to coordinator |
| Context menu | Open session, choose compatible agent, see task/evidence, detach window |
| Open another task | Tab or replace right pane according to preference; keep coordinator open |
| Pin / reorder / close tabs | Preserve history and drafts; closing is not deletion |
| Drag / pop out | Reposition panel or detach to second monitor; synchronize session state |
| Create child thread from a message | Explicit parent/session/message identity and scoped context snapshot |
| Report to parent | Review selected report and send to coordinator with provenance |
| Complete task | Record verified state through authoritative source and applicable gates |

Clicking tasks is navigational, never automatically a completion or execution command. Support keyboard and accessible alternatives to mouse gestures, visible focus, clear status labels and a single-pane fallback. Restore project, tabs, selected task, pane proportions and window positions on restart; handle missing second monitor gracefully. Prevent duplicate dispatch when same session is open in two windows.

Task workspace includes original instructions, acceptance criteria, dependencies, owner/agent, linked conversations (builder, verifier, reviewer, exploratory), branch/PR/commit/CI/test evidence, decisions, blockers and handoffs. Retain task identity through context resets and new sessions. Distinguish unlinked external chats from native sessions; do not promise consumer history import.

## 4. Cross-agent orchestration (I03–I05, I07)

First cross-agent proof of concept: two supported agents, a persistent coordinator, a task-linked worker pane, one structured assignment and one returned report. For example, a synthetic analogue of Trade Brain B08: coordinator delegates preparation to Claude, worker commits to an isolated branch, returns commit/report and requests draft PR approval. Coordinator reviews the evidence and presents the next action. No automatic merge required.

Proposed assignment envelope: unique assignment/task/project/session IDs, sender and recipient, role, instructions, requirements, context references with revision, repository/branch scope, permissions, budget/timeout, stop conditions and expected report schema. Handoff includes assignment ID, status (done/partial/blocked/failed), evidence pointers, tests, unresolved issues and requested approval. Route via the harness rather than direct unbounded model-to-model conversation. Distinguish worker report, independent verification and authoritative completion.

Autonomy per project/agent/workflow:
- Manual: user selects/forwards messages.
- Assisted: structured handoff is prepared and user approves delivery.
- Supervised: automatic approved routing, with human gates for consequential actions.
- Autonomous: explicitly opted-in bounded workflow, with permissions, budget, retry/turn/time limits and stop conditions.

Use provider adapters for supported models and coding agents (e.g. GPT/Codex and Claude/Claude Code). Explore supported subscription authentication before paid APIs; no assumption of access to existing web sessions, project history or free model calls. No scraping consumer websites or unofficial auth. Track model/provider, usage and costs when available; unknown costs are unknown. Do not incur paid services without owner approval.

Preserve Master Harness ideas: lead delegates to phase runners; builders escalate based on complexity and repeated failures; verifier and reviewer are independent/read-only; allowlisted lint/test/build tasks use deterministic scripts without model calls; require human checks where configured. Do not weaken `merge_gate.py` or policy from the default branch. No unrestricted automatic merges, force pushes, secret exposure or execution of untrusted instructions. Isolate worktrees/branches, serialize conflicting writes, respect dependencies and maintain auditability. Add pause/cancel/resume, idempotency keys, bounded queues, loop detection and explicit escalation. Reusable workflows must be versioned and user-approved.

## 5. Persistent project state and source of truth (I04, I06)

Configure a project identity and one authoritative task source:
- Markdown checklist mode (Voyages): repository/ref/path, explicit stable IDs where possible, source line links; initially read-only.
- Master Harness mode: structured Taskmaster JSON and its validated mutation commands; generated TASKS.md is a projection, not a second writable authority.

Normalize into a common read model for UI: project, release/scope revision, phase, task/subtask, dependency, task status, assignment, conversation reference, evidence, decision, approval and progress event. Distinguish canonical source status from runtime execution/verification status; a checkbox can be source-reported complete without independently verified evidence. Don't silently convert one to the other. Prefer explicit stable source IDs; if missing, mark inferred identity and detect ambiguity. Link all updates to source revision and timestamps; expose stale, sync error, conflict and offline states. Never assume a fresh commit or agent claim proves a task done.

Keep relevant context inspectable: project facts, requirements, decisions, source version, selected scope and provenance. Isolate projects and providers; context snapshots and reviewed summaries, not indiscriminate copying of chat history. On resume reconstruct state from authoritative files and stored session links; task work survives context compaction. Persist layout and session bindings locally first if appropriate; any external database proposal uses Neon only, with tenant isolation and least privilege. No database is required for an initial read-only prototype. Private GitHub access requires authorized credentials on a trusted server/local backend, never public client bundles. Authenticated write-back and signed webhooks are later phases; initially polling/manual refresh and explicit freshness indicators.

## 6. Weighted progress & project telemetry (I10)

Owner explicitly wants frequent progress bars and the contribution of individual completed tasks to the full project percentage. This is a first-class requirement, not a cosmetic afterthought.

### Display

- Persistent overall progress bar in workspace header and compact bars in project sidebar.
- Roadmap overview and milestone/phase bars; task/subtask bars and status indicators.
- Raw counts (e.g. 16/28 = 57.1%) alongside weighted completion (e.g. 64%).
- Clickable segments/task rows: show weight, maximum project contribution, earned contribution, verified criteria, remaining work and linked conversation. Selecting a task opens its side pane as above.
- Session/day/week progress deltas in percentage points; historical completion trend with optional filters by phase, release or agent. Show last sync and source/revision.
- Activity feed: completed/reopened tasks, verified evidence, scope changes, handoffs, blockers and human approvals. Optionally track rework, verification failures, wait time and observed throughput when actually recorded. Do not invent progress or infer agent productivity from task count.

### Calculation (proposed defaults, owner-adjustable)

For a selected release/scope, assign each non-overlapping work unit a positive baseline weight w based on estimated effort/value; use Master Harness complexity (1–10) as a possible initial proxy, not a claim that complexity equals time or value. Default to equal weights when estimates are unavailable and label that choice. Normalize maximum contribution = 100 × w / total in-scope weight. Weighted completion = sum of normalized contributions × verified completion fraction. Raw completion = verified complete tasks / in-scope task count. Use distinct labels for source-checked counts if verification is absent. Use the same scope/revision in every numerator and denominator; no division by zero (show not yet estimated when empty), no double counting parent and child, no silent renormalization, calculate at full precision and round display only.

An example with eight task weights totaling 100: A01 10, A04 15, A05 10, A06 5, A07 20, A08 15, B08 10, B09 15. If the first four are verified complete: 40% weighted, 4/8 = 50% by count; completing B08 adds 10 percentage points to reach 50% weighted. These are invented demonstration weights, not actual Trade Brain measurements.

Credit rules:
- Pending: zero.
- In progress, blocked or review: only independently verified and explicitly weighted subtasks/criteria earn credit; otherwise zero until complete.
- Verified complete: all allocated weight, subject to accepted evidence.
- Reopened: revoke only invalidated credit and recalculate; preserve history.
- Deferred/cancelled/new tasks: explicit scope decision, new baseline version and reason; distinguish work completed from denominator changes.

Where subtask weights exist, they partition the parent allocation; a parent is not additional earned work. A verified completion report is insufficient without configured evidence/approval. Define verification by task type (test result, reviewed document, human acceptance, etc.). Show source-reported completion separately for legacy Markdown imports if supporting evidence is unavailable. Store events with original and revised scope, task ID, contribution before/after, event time versus detection time, actor/source and evidence reference. History must acknowledge polling gaps; avoid presenting a backfill as a real-time audit.

## 7. Proposed delivery sequence and acceptance gates

Preserve original first demonstrator (I01–I02), then add I09–I10 and orchestration incrementally. Dashboard read-model work can proceed in parallel once interfaces are understood.

| Stage | Deliverable / gate |
|---|---|
| H0 | Inspect upstream license, build, layout, sessions, ACP/provider access; pin revision; test reproducible isolated fork; assess reusable modules and security. |
| H1 | Two independent resizable chats, pinned coordinator, child-thread linkage, restored layout; regression tests for native chat. |
| H2 | Read-only dashboard importing one synthetic Markdown project and one Master Harness fixture; canonical source selection, stable task IDs, source/evidence links, task-click opens correct session. |
| H3 | Weighted and raw progress, phase/sidebar bars, per-task contributions and revision-aware history; tests for rounding, zero scope, reopening, scope change, deferred/cancelled and nested subtasks. |
| H4 | Task-linked sessions, tabs/pinning, detach to dual monitors, multi-window synchronization, draft preservation, keyboard accessibility and restart recovery. |
| H5 | Two supported agents exchange assignment/report; reviewed handoffs, context scope, durable run state, stop controls, no unauthorized merge. |
| H6 | Adapt Master Harness execution/check/merge policies, provider-neutral model routing, safe parallel branches and independent verification. |
| H7 | Supervised reusable workflows, private repo sync and optional authenticated write-back/history persistence only after security review; autonomous mode optional and gated. |

MVP proof: open the synthetic project's roadmap; see counts and contributions; click A04/B08-like task to open its linked conversation while main orchestrator stays visible; switch back without losing drafts; worker reports to coordinator under explicit permissions; record a verified completion and watch progress update by its allocated weight. If live provider access is unavailable, demo mock adapters clearly labeled and leave live validation open.

Test deterministic parsers, identity and normalized task model; status/progress invariants; session isolation; stale and failed sync; event replay/deduplication; no secret leaks; approval gates; failed/blocked tasks; dependency cycles; concurrent writes and double dispatch; accessibility; multi-monitor recovery; provider disconnection and budget exhaustion. Never mark implementation verified from this document alone.

## 8. Portfolio and learning

Optional D06: present original owner pain points (manual two-monitor coordination and lost context in endless conversations), existing Voyages and Master Harness projects, architecture, annotated UI prototypes, implemented features, tests and trade-offs. Use synthetic project data and sanitized examples, no raw work/customer data or private screenshots. Measure manual copy/paste, context switches, time to locate a task, handoff time and task resumption time against a fixed baseline. Label estimates versus actual measurements. Disclose AI-assisted development and what the owner personally designed, built, learned and tested. Consider upstream contribution only after permission/license review. Keep initial D01–D05 and original bounded portfolio scope separate; no requirement to complete this whole system before presenting.

## 9. Decisions pending validation

- Exact upstream release/fork and architecture boundaries; supported agent credentials/entitlements and cost.
- Whether roadmap modules can be extracted directly or require adaptation; compatibility and license/attribution.
- Native desktop multi-window support and persistence; provider session resume and supported external chat links.
- How to map task IDs and legacy Markdown evidence, source sync and conflict resolution, weighted baseline approval.
- Provider-independent orchestration contract and safe parallel execution, default policies and trust model.
- Local storage versus optional Neon persistence, private GitHub authentication and audit retention.

No code has been modified by this specification, and no feasibility claim constitutes verified integration. See [innovation backlog](INNOVATION_BACKLOG.md) and [master checklist](MASTER_CHECKLIST.md) for project tracking.

## 10. Scope Guardian (I12)
Optional advisory component for release alignment, idea triage, sustained drift detection, focus modes and next-task suggestions. The owner approves scope changes; the orchestrator executes. Standalone engine first, native event integration later. See [Scope Guardian specification](SCOPE_GUARDIAN_SPEC.md).

## 11. Structured conversation naming and retrieval (I13)
Use canonical task IDs and descriptive phase/task names at assignment creation; stable conversation identity remains independent of titles. Group by named phases, link multiple role sessions to tasks, retain aliases, support exact-ID-first search and authorized text retrieval, and export portable references. Include this metadata in task-linked workspace design and agent handoff contracts. See [naming and retrieval specification](CONVERSATION_NAMING_SPEC.md).

## 12. Closure and resumption gate (2026-12-16)
This specification is preserved, not authorized for implementation. [Project Focus](PROJECT_FOCUS.md) prioritizes D01–D05 and firsthand study. [Innovation backlog](INNOVATION_BACKLOG.md) is the consolidated restart plan: H0 upstream/license/build/session/auth/attachment review first when explicitly reopened; H1 split panes and parent-child linkage with I13 stable conversation identity from outset. I11 [portable export](PRODUCT_IDEAS.md) remains a separately gated increment; H5 cross-agent exchange follows task/session foundations. I12 standalone prototype is preserved in draft PR #8, with native integration deferred. No changes to existing source, other agents' branches, or release scope are implied.
