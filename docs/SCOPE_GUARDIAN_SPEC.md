# I12 — Scope Guardian & Intelligent Idea Prioritization

Owner: Andel O'Bryan | 2026-12-16 | Status: proposed; implementation pending

## Purpose
Optional project advisor that helps users finish the release they intended to build, without losing good ideas. Detect meaningful sustained scope drift, evaluate ideas and suggest a return to the next ready task. The orchestrator executes; the guardian protects alignment. The user controls both. This is a focus aid, not a medical treatment, diagnosis, surveillance or productivity ranking system.

## Inputs and architecture
Read explicitly authorized project ID, release and revision, approved PRD goals/non-goals, acceptance criteria, roadmap, dependencies, tasks, constraints, decisions and relevant visible events. Approved baseline is authoritative. Start with a standalone local engine and CLI/demo using synthetic JSON/Markdown fixtures. Inspect Master Harness's architecture and task schema at https://github.com/jenozu/master-harness; read-only adapters for .taskmaster/docs/prd.md, .taskmaster/tasks/tasks.json, .claude/rules/memory.md, parking-lot.md and /adapt are candidates. Do not mutate other repositories. Native Thunderbolt session/event integration depends on verified upstream interfaces and is a later gate.

Use event-driven evaluation on idea submission, assignment creation, task switch, milestone completion and optional active-project checkpoints. Do not use idle time, typing behavior, chat length or elapsed time alone as drift evidence. Track relevant consecutive events, baseline revision, confidence and authorized exploration windows; reset on approved pivot or return to scope. Debounce duplicates, cooldown reminders and snooze. Distinguish legitimate investigations and blocker resolution from drift.

Deterministic policy first; optional model adapter for ambiguous semantics. Explicit provider opt-in, bounded context, time/call budgets, validated structured outputs, cancellation and safe needs-review fallback. No continuous expensive polling, mandatory paid APIs or new database. Neon only if a hosted database is approved later. Treat project documents and model output as untrusted data; no secrets, unauthorized cross-project access or execution of embedded instructions.

## Evaluation
Assess goal alignment, user value, release urgency, estimated effort, dependencies/unblocking, opportunity cost, risk and deferrability with anchored low/medium/high/unknown ratings, rationale, confidence and requirement/task references. Never present model estimates as measured facts. High value alone does not mean current-release priority. Escalate necessary correctness, security and safety blockers.

- Include now: required criterion or significant blocker; identify scope impact.
- Next release: worthwhile but not essential now.
- Ideas Lab / parking lot: preserve idea, motivation, source, rationale and suggested revisit milestone.
- Explore separately: bounded child-thread experiment with return checkpoint.
- Needs review: insufficient evidence or conflicting goals.

Owner may accept, override, edit, dismiss, snooze or reevaluate. Save decisions with stable ID and baseline revision. Scope change proposal shows affected tasks, dependencies, acceptance criteria, effort/risk and progress denominator impact. No automatic changes to approved PRD, tasks, weights, deadlines, permissions or merge policy. Existing owner-approved mutation workflow is required.

## Modes
| Mode | Behavior |
|---|---|
| Off | No evaluation or collection of new activity. |
| Passive | Checkpoints or explicit requests only; no interruption. |
| Balanced | Suggested default after opt-in; subtle notice after meaningful sustained deviation or significant scope proposal. |
| Strict focus | Flag out-of-scope assignments before dispatch; any future blocking gate requires explicit configuration and human control. |
| Brainstorming | Capture authorized ideas without redirection; optional exploration window and return checkpoint. |

Opt-in per project. Show current mode, original goal, recommendation, short rationale, suggested next task and controls to pause, snooze, disable, delete history and override. Avoid judgmental language and repeated interruptions. Do not block urgent safety work.

## Delivery and acceptance
- [ ] Versioned validated snapshot, event, assessment, recommendation and decision contracts; runnable standalone local engine/CLI/demo and setup documentation.
- [ ] Evaluate essential fix, nice-to-have, unrelated idea, legitimate exploration, urgent blocker, unknown evidence and approved pivot.
- [ ] Test sustained drift, all five modes, dedupe, cooldown, snooze, cancellation, budgets, disabled-state zero model calls, idle and brainstorming false positives.
- [ ] Persist local decisions safely and export Markdown/JSON idea proposals with provenance; do not silently write to real PRDs or project plans.
- [ ] Read-only Master Harness adapter and neutral fixture adapter; optional injectable evaluator with deterministic mock tests; live provider only if authorized and supported.
- [ ] Fail safely on stale snapshot, revision conflict, malformed input/model output, provider failures, prompt injection and cross-project access.
- [ ] Demonstrate synthetic end-to-end workflow, including human override, a legitimate blocker, deferred idea and return to original task; measure observed false alerts and resumption time without invented results.
- [ ] Document future Thunderbolt event/session adapter and Ideas Lab handoff; native integration remains open until actual client is available.
- [ ] Preserve existing Learning Hub, curriculum, deployment privacy and other agents' branches. Keep implementation isolated.

Portfolio D06: show the motivation, actual working local prototype, test evidence, design trade-offs and integration limitations. Do not claim medical benefits or native integration without evidence.
