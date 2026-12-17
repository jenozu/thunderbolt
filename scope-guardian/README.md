# Scope Guardian I12 — standalone prototype

Node.js 22+, no dependencies or API keys. From repository root:

```sh
node scope-guardian/cli.mjs demo
node --test scope-guardian/engine.test.mjs
node scope-guardian/cli.mjs sample - /path/outside/repo/state.json
```

Default Off. Type mode balanced to opt in. Interactive sample refreshes synthetic snapshot timestamp; real fixture mode requires a freshly verified observedAt (Unix ms) and explicit revision. For your own JSON snapshot use cli.mjs fixture PATH STATE. Sample schema in fixtures/sample.json. Try:
```
idea {"id":"charts","title":"Charts","description":"Visualize invoices","refs":["T1"],"ratings":{"alignment":"medium","release":"low","value":"high","deferrability":"high"}}
event {"id":"e1","kind":"direction","alignment":"out","confidence":"high"}
event {"id":"e2","kind":"direction","alignment":"out","confidence":"high"}
event {"id":"e3","kind":"direction","alignment":"out","confidence":"high"}
decide charts override {"override":"SAVE TO IDEAS LAB","rationale":"Ship importer first"}
export charts md
next
history
quit
```
Harness: cli.mjs harness PROJECT_DIR CONFIG.json STATE.json. Config: project, release, observedAt, optional objective, criteria [{id,text}], blockers [{id,ref,necessary,evidence}]. Reads fixed PRD, Taskmaster master tasks, memory, parking lot, manual checks; content hash revision. No writes to Harness. Criteria and blocker semantics explicitly mapped; no PRD parsing. Human and queued tasks conservatively excluded; dependencies must be done. /adapt and merge gate remain external. Reconcile changed source via explicit engine pivot; CLI does not expose pivot. Archive the old state and use a new dedicated state file if you cannot reconcile programmatically. The revision includes the selected release and criteria/blocker mapping. Keep state outside the Harness project; input path aliases and malformed or foreign state are rejected.

## Policy
Version 1 snapshot/event/idea/decision. Supplied estimates low (little), medium (moderate), high (substantial), unknown (unassessed) cover alignment, release, value, urgency, effort, unblocking, opportunity cost, risk, deferrability (high = easy to defer). Urgent referenced criterion or documented necessary blocker suggests Include Now; high value but deferrable suggests Next Release; unrelated work saved or separately explored; uncertainty Needs Review. Effort/risk/opportunity cost are surfaced, not combined into a misleading score. No semantic proof; structured evidence from authorized caller, not automatic transcript analysis. Model interface synchronous injectable, explicit opt-in, bounded text, no retries, call budget, validates suggestion and rationale; never authorizes scope. Cancellation before/after call, no hard timeout for arbitrary code. No live provider configured.

Events: authorized caller supplies project, revision, ID, kind, alignment, confidence. Balanced three distinct off-scope events or significant high-confidence change; Strict early assignment flags, no blocking. Passive checkpoints only, no notices. Brainstorming captures ideas without notices; Off/paused no collection. Snooze/cooldown/authorized exploration, dedupe ID, reset on return and pivot. No elapsed-time or idle inference. Owner accept/override/dismiss; include-now requires scope impact (requirements/tasks/dependencies/acceptance/effort/risk/delay/progressImpact), approved proposal only, not PRD rewrite. Weighted progress impact qualitative until weights verified. Local single-owner CLI, not multi-user auth.

## Security and limits
No network, command execution, external mutation or secrets requested. Source text and model suggestions treated as data. Host must authenticate and authorize project/event/owner inputs; API owner flag is not authentication. Read-only fixed paths with symlink containment and size bound. Atomic local state replacement with file fsync, no concurrent writers/locking, encryption, directory fsync or tamper-proof audit. Keep state outside repository; corruption fails closed, restore backup manually. Dedupe exact IDs only. No semantic drift classification, background daemon, native UI, live provider, hard timeout, semantic duplicate detection or real human outcomes. Synthetic demonstration only; no medical claims.

## Integration
Master Harness schema and architecture: https://github.com/jenozu/master-harness/blob/main/docs/task-schema.md and https://github.com/jenozu/master-harness/blob/main/docs/architecture.md. Preserve /adapt approval, manual checks and merge gate. Voyages (https://github.com/jenozu/roadmap) read-only checklist remains authoritative; host supplies verified weights and denominator. Ideas Lab imports exported stable idea ID/project/revision/references only after owner review. Upstream documentation identifies chat_threads.project_id, ChatSession.projectId, getProject, getOrCreateChatThread (https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/projects.md) and src/acp/connect.ts, session/update routed by sessionId, chat_threads.acp_session_id (https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/acp-agents.md). These are documented integration candidates, not verified extension hooks. Host must supply authenticated task/session mappings, authorized meaningful events, fresh revisions, opt-in controls, owner approval and bounded context; route nextTask to relevant session. Native integration remains I3.07.

## Evidence
Final bounded prototype checkpoint per PROJECT_FOCUS.md: original 28 engine scenarios retained; additional regression groups cover malformed/cyclic snapshots, ambiguous evidence, duplicate or stale ideas, uncertain activity, corruption, cross-project notices, export safety, protected state paths and revision hashing. The demo asserts expected outcomes, including necessary fix, deferred idea, debugging, sustained drift, owner override and return. Run the commands above or check PR #8 Actions for actual results. No native integration, live adapters, additional features or educational completion claimed. Existing single-writer and structured-input boundaries remain.
