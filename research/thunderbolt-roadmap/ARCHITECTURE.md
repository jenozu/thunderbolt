# Architecture and implementation proposals

> Independent proposal based on public code. This is not Thunderbolt's internal architecture or an approved design.

## One run, shared by every feature
The priority roadmap items meet in a single concept: an agent run. A run starts from a trigger, uses an agent definition, executes in a location, passes proposed actions through review, and leaves a record.

| Part | Question it answers | Roadmap item | Closest upstream foundation |
|---|---|---|---|
| Workspace | Whose data and policy apply? | [Switch between workspaces](features/switch-workspaces.md) | Per-account local data slots |
| Agent definition | What is the agent for, and what can it use? | [Create your own agents](features/create-your-own-agents.md) | Skills, projects, connections and ACP agents |
| Trigger | Why did it start? | [Background agents](features/background-agents.md) | Saved-prompt automations |
| Location | Where does it run, and what can it reach? | [Choose where your agent works](features/choose-where-agent-works.md) | Browser harness, hosted agent and local bridge |
| Context | What is the user working on now? | [Mini apps that follow your work](features/mini-apps-follow-work.md) | Per-send view snapshot |
| Action review | May this step proceed? | [Automatic command review](features/automatic-command-review.md) | ACP permission store and dialog |
| Computer access | Which applications may it operate? | [Computer use](features/computer-use.md) | None found |
| Usage | What did it consume? | [Token and cost tracking](features/token-cost-tracking.md) | Managed-inference ledger |
| Retention | How long should the record exist? | [Temporary chats](features/temporary-chats-retention.md) | Soft deletion and local storage |

## Proposed run record
| Field | Purpose |
|---|---|
| Workspace and owner | Prevents work crossing account boundaries |
| Agent and version | Shows which instructions and tools were used |
| Trigger | Separates a person, a schedule and an event |
| Location and grants | States filesystem, network and application access |
| Decisions | Records allowed, denied and escalated actions with the reason |
| Usage and basis | Marks cost as billed, estimated or unavailable |
| Outcome | Completed, partial, waiting for approval, failed or stopped |
| Retention | Controls expiry and prevents temporary work being kept |

## Where the features conflict
- **Background work and encryption.** A closed device cannot decrypt data for a server. Server-side runs need a deliberate, narrow grant of data.
- **Temporary chats and accountability.** A detailed run log could defeat the purpose of a temporary chat. Temporary runs should leave no content behind, and may need to exclude background work entirely.
- **Cost tracking and external agents.** Some agents may not report usage. The interface must show unavailable, not zero.
- **Command review and location.** The same command carries different risk in a sandbox and on a personal computer, so policy must include location.
- **Workspace switching and background runs.** A run must remain tied to the workspace that started it after the user switches.

## Suggested sequence
1. Define the run record and log existing permission decisions.
2. Add rule-based command review and location disclosure.
3. Introduce agent definitions and personal usage views.
4. Add in-app schedules with budgets and parked approvals.
5. Consider closed-app execution, event triggers and computer use after a security review.

## Relationship to W09–W11
The [H0 architecture research](https://github.com/jenozu/thunderbolt/pull/13) covers split panes, parent-child threads, export and conversation naming. W12 does not redefine those contracts. If both proceed, H0's `ThreadEdge`, `Assignment` and `Handoff` should remain the source for conversation relationships, and an agent run should reference them.

## Open decisions
- Is a run record local, synced, or split between metadata and content?
- Can ACP agents report enough detail for usage and command review?
- Which parts belong in the open client, the backend or an agent adapter?
- Would Thunderbolt welcome an upstream discussion before a prototype?
