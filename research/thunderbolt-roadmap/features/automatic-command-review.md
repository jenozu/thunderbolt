# RM-10 — Automatic command review

## Plain-language explanation
When an agent wants to run a command, someone has to decide whether that is safe. Asking the person every time is tiring; never asking is risky. This roadmap item proposes a second model that reviews the commands an agent wants to run, lets routine steps through and brings only the decisions that need a closer look back to the person.

## User problems addressed
- Approval fatigue: frequent prompts train people to click allow without reading.
- Remembered blanket allowances can be broader than intended.
- Unattended agents (background, cloud) cannot wait for a person on every step.
- Agents sometimes explain a denied or cancelled action misleadingly.

## Practical use cases
- A coding agent runs tests and reads files without prompts, but a push to a shared branch comes back for approval.
- A background brief reads mail freely but cannot send mail without the user.
- A local agent's delete command is escalated with a plain-language explanation of what would be removed.

## Existing Thunderbolt capabilities
- **Upstream:** ACP agents request tool permission over the wire; `requestPermissionViaStore` checks remembered allowances keyed by agent and, more narrowly, by ACP tool kind, otherwise a dialog resolves a pending permission ([chat-runtime.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/chat-runtime.md)).
- **Upstream:** built-in tools auto-run by product decision (same source).
- **Upstream:** adapter termination cancels every outstanding permission request for an agent.
- **Upstream:** an open issue reports a misleading agent explanation after an edit permission is cancelled ([issue #1758](https://github.com/thunderbird/thunderbolt/issues/1758)).
- **Available:** the assistant asks before deleting a skill and waits up to two minutes ([Skills](https://www.thunderbolt.io/docs/using/skills/)).
- **Planned:** second-model review of agent commands (official roadmap, Q2 2027).

## Relevant competing implementations
Unverified in this checkpoint.
- Coding agents offer permission modes from always-ask to auto-approve, sometimes with a classifier that approves routine actions and escalates risky ones.
- Allow, ask and deny rule lists keyed by command patterns are common.
- Separating an actor model from a reviewer with fewer privileges is a recurring safety pattern.

## Technical feasibility
Feasible for ACP agents because there is already a single interception point (the permission request) and a resolution path (the dialog). The work is a policy engine in front of the dialog and a reviewer call. Cost and latency matter: a model call per command is expensive, so deterministic rules should settle most requests first. Built-in tools currently auto-run, so extending review to them is a product decision as well as engineering.

## Proposed architecture
Proposed, not Thunderbolt's architecture. A layered decision for each permission request. Layer 1, deterministic policy: allow, ask and deny rules by agent, tool kind, command pattern and execution location; deny wins; policy changes always require the user. Layer 2, model review: only for requests Layer 1 marks uncertain; the reviewer receives the proposed action, minimal context and the policy, has no tools, and returns allow, escalate or deny with a one-sentence reason. Layer 3, the user: escalations reach the existing dialog with the reviewer's reason shown. Every decision is logged with the layer that made it. Reviewer failure or timeout escalates; it never allows.

## Dependencies and prerequisites
- Execution locations (RM-06) because the same command differs in risk by location.
- Cost tracking (RM-02) to attribute reviewer spend.
- Background agents (RM-08) as the main consumer of non-interactive review.
- A choice of reviewer model, including a local option for privacy.

## Security, privacy and permissions
- Fail closed: errors and timeouts escalate to the user.
- The reviewer sees only what it needs; it must not receive secrets or unrelated history.
- Proposed commands may contain injected text; the reviewer treats them as data.
- Policy edits are never auto-approved. A person must approve changes to the rules.

## User experience considerations
- Show why something was allowed or escalated, in one sentence.
- A review log per chat or run.
- Simple presets (cautious, balanced, autonomous) that map to explicit rules the user can inspect.

## Master Harness connections

- HP-02 runs clear, deterministic checks before any model is asked.
- HP-07 supports a reviewer with fewer permissions than the agent it checks.
- HP-08 gives every escalation a scope, target, reason and expiry.
- HP-10 suggests scope drift as one extra signal for review.

## Implementation phases
1. Decision logging for today's permission flow (who decided, how).
2. Deterministic Layer 1 policy with presets.
3. Model reviewer for uncertain requests, behind an opt-in.
4. Non-interactive mode for background runs with parked escalations.
5. Optional extension to built-in tools.

## Acceptance criteria
- Deny rules are never overridden by the reviewer.
- Reviewer errors and timeouts always escalate.
- A test suite of labelled commands shows the escalation rate and false-allow rate; false allows on the high-risk set must be zero before release.
- Each decision records its layer and reason.
- Cancelled or denied actions are reported to the agent in a way that prevents misleading explanations (regression for issue #1758).

## Testing and verification
A labelled corpus of benign, risky and adversarial commands per location; deterministic policy unit tests; reviewer evaluation with measured precision and recall; latency and cost measurements; fault injection for reviewer failure; regression tests for the existing permission dialog.

## Prototype and demonstration opportunities
- R3 sketch: a deterministic policy simulator that classifies sample commands as allow, ask or deny and explains which rule matched, with no model involved.
- R4 candidate: add an optional reviewer step against a labelled corpus and report measured rates.

## Education and onboarding
- Explainer: how layered command review keeps routine work moving.
- Guide: choosing a review preset.
- Transparency note: what the reviewer sees.
- Community discussion: which commands should always come back to a person.

## Research notes, sources and open questions
- Will review cover built-in tools, which currently auto-run?
- Which model reviews, and can it be local?
- How are remembered allowances migrated into explicit policy?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [chat-runtime.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/chat-runtime.md), [issue #1758](https://github.com/thunderbird/thunderbolt/issues/1758).
