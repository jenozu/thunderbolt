# RM-08 — Background agents

## Plain-language explanation
Most agent work starts when a person types. Background agents would start on their own: at a set time, or when something happens, such as an email arriving. The roadmap's example is preparing a briefing when a message comes in, potentially while Thunderbolt is closed. The official wording frames this as something the team is exploring.

## User problems addressed
- Routine preparation (daily briefs, inbox summaries) requires remembering to ask.
- Time-sensitive events are noticed late.
- Long tasks occupy the foreground and the device.
- Results of unattended work need a trustworthy record of what happened and what it cost.

## Practical use cases
- A morning brief generated before the workday from calendar and mail connections.
- A summary of an incoming email thread from a key contact, ready when the user opens the app.
- A weekly report drafted from a project's chats and tasks.
- A long research job that continues after the laptop is closed (overlaps Choose where your agent works).

## Existing Thunderbolt capabilities
- **Upstream:** automations exist as saved prompts with a title, prompt and model; defaults include Daily Brief and Important Emails ([automations.ts](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/defaults/automations.ts)). Running one opens a chat flagged as automation-triggered (`was_triggered_by_automation` in [tables.ts](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/db/tables.ts)).
- **Available:** Google and Microsoft integrations provide mail and calendar tools to the built-in assistant ([Using Thunderbolt](https://www.thunderbolt.io/docs/using/)).
- **Available:** each reply has a request ceiling and stops starting new requests after two minutes, so a loop cannot quietly spend budget ([Chat](https://www.thunderbolt.io/docs/using/chat/)).
- **Upstream:** a backend-hosted agent with usage limits exists under `backend/src/hosted-agent/`.
- **Not found:** a scheduler, an event trigger or execution while the app is closed.
- **Planned:** schedule and event triggers, including closed-app execution (official roadmap, Q1 2027, exploratory).

## Relevant competing implementations
Unverified in this checkpoint.
- Some assistants offer scheduled tasks that run a prompt at a time and notify the user.
- Workflow tools trigger actions on events such as new mail through webhooks or polling.
- Cloud coding agents run tasks asynchronously and report back with results for review.

## Technical feasibility
Feasible in stages. Scheduled runs while the app is open are low risk using the existing automations. Closed-app execution requires a server-side runner, which conflicts with local-first and end-to-end encryption: a server cannot read encrypted chat content or device-local credentials. Event triggers on mail require a push or polling source that has credentials. Preliminary rating: low for in-app schedules; high for closed-app and event-driven runs, dominated by credential custody and encryption.

## Proposed architecture
Proposed, not Thunderbolt's architecture. Separate four concerns. A trigger (time, event, manual) produces a run request. A runner location executes it (device while open, self-hosted backend, or hosted agent; see RM-06). A run policy bounds it: allowed tools, budget, maximum duration, approval rules and stop conditions. A run record captures inputs, steps, cost, outcome status and any pending approvals. An automation becomes an agent definition (RM-05) plus a trigger. When a run needs approval while the user is away, it parks only that branch of work and notifies.

## Dependencies and prerequisites
- Agent definitions (RM-05) as the unit a trigger starts.
- Execution locations (RM-06) and cost tracking (RM-02) for server-side runs.
- Command review (RM-10) so unattended runs do not need constant approval.
- A credential delegation model for server-side runs that preserves the "credentials never sync" principle.
- Workspace awareness (RM-07) so runs belong to the right account.

## Security, privacy and permissions
- Server-side runs read data the server otherwise cannot; this must be opt-in per automation and disclosed.
- Event content (an email) is untrusted input and a prompt-injection vector; treat it as data, never as instructions.
- Unattended runs default to read-only tools; write actions require pre-approved policy or a parked approval.
- Hard budget and duration caps per run.

## User experience considerations
- An activity view listing scheduled and past runs with status, cost and a link to the produced chat.
- Notifications that state the result, not just that something ran.
- Pause all background activity with one control.

## Master Harness connections

- HP-04 lists stop conditions that could become run settings.
- HP-03 suggests a structured outcome instead of a free-text summary.
- HP-08 lets a blocked step wait while independent work continues.

## Implementation phases
1. In-app schedules for existing automations with a run record.
2. Run policy (tools, budget, duration) and activity view.
3. Parked approvals and notifications.
4. Server-side runner on self-hosted deployments, opt-in, with disclosed data access.
5. Event triggers starting with one integration.

## Acceptance criteria
- A scheduled automation runs at the configured time while the app is open and records inputs, cost and outcome.
- A run exceeding its budget or duration stops and reports a partial result.
- A run that needs a write approval parks and notifies, without blocking other runs.
- Server-side runs only happen for automations explicitly opted in, and the disclosure names what the server can read.

## Testing and verification
Clock-controlled scheduler tests; budget and duration cap tests; injection tests with adversarial email content; approval parking tests; end-to-end tests for runs while the app is closed on a self-hosted test deployment.

## Prototype and demonstration opportunities
- R3 sketch: a run policy and activity log for the Daily Brief automation, using synthetic data.
- Demonstration of a prompt-injection email being treated as data.

## Education and onboarding
- Explainer: what runs in the background, where, and with which permissions.
- Tutorial: turn the Daily Brief into a scheduled automation.
- Safety guide: setting budgets and approvals for unattended agents.
- Community discussion: which triggers matter most.

## Research notes, sources and open questions
- Where does a closed-app run execute for users without a self-hosted backend: Thunderbolt Cloud?
- How are mail credentials delegated to a server-side runner without syncing them?
- Are automations already scheduled anywhere in a released client? Not found at the pinned revision.
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [automations.ts](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/defaults/automations.ts), [Security and privacy](https://www.thunderbolt.io/docs/admin/security-and-privacy/).
