# RM-06 — Choose where your agent works

## Plain-language explanation
An agent's work has to happen somewhere: in a protected scratch space, on a server, or on the person's own computer. This roadmap item would make that a deliberate choice for each task. A person could try something safely in a sandbox, hand a longer job to the cloud, or grant local access when the agent genuinely needs files on their machine.

## User problems addressed
- People cannot easily tell where an agent's commands run or which files it can reach.
- The safest place to try an unfamiliar task (a sandbox) and the most useful place for real work (local files) are different, and switching between them is not a single decision today.
- Long tasks tie up the device if they can only run locally.
- Organisations need to restrict where agents may run, for compliance reasons.

## Practical use cases
- Try a data-cleaning script on an attached CSV in a sandbox, then rerun it locally on the real folder.
- Run a long research task in the cloud while the laptop is closed (overlaps Background agents).
- Let a coding agent work in a local repository with explicit, revocable access.
- An administrator allows sandbox and cloud only, never local access, for a regulated team.

## Existing Thunderbolt capabilities
- **Upstream:** an in-browser agent harness gives the built-in agent a shell and filesystem with no install step, jailed to a per-thread workspace with path validation and symlink refusal; the shell has no network ([in-browser-agent-harness.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/in-browser-agent-harness.md)).
- **Upstream:** a backend-hosted agent with usage limits and pricing exists under `backend/src/hosted-agent/`.
- **Available:** agents on the user's own machine can be bridged peer-to-peer with the `thunderbolt` command-line tool, with no network setup ([Connections](https://www.thunderbolt.io/docs/using/connections/)).
- **Available:** the docs state tools run where the agent runs; an external agent brings its own tools and model.
- **Available:** artifacts already run in an isolated frame that cannot fetch data or read the app ([Chat](https://www.thunderbolt.io/docs/using/chat/)).
- **Planned:** sandbox, cloud and local as a user-facing choice (official roadmap, Q1 2027).

## Relevant competing implementations
Unverified in this checkpoint.
- Coding agents commonly offer local execution and cloud execution in isolated containers, sometimes from the same interface.
- Some agents expose sandbox modes ranging from read-only to full access, with network off by default in the sandbox.
- Hosted chat products run code in server-side sandboxes with no access to the user's machine.

## Technical feasibility
Feasible, because the three locations already exist separately. The main work is a consistent abstraction: a location descriptor that states filesystem scope, network access, credential availability, persistence and cost, plus routing a task to the matching runtime. Moving a task between locations (sandbox to local) needs explicit file transfer rules. Risk is highest for local access, where scope, revocation and auditing must be clear.

## Proposed architecture
Proposed, not Thunderbolt's architecture. An `ExecutionLocation` descriptor with fields: `kind` (sandbox, cloud, local), `filesystem` (none, workspace-only, granted paths), `network` (off, allowlist, on), `credentials` (none, delegated), `persistence` (ephemeral, per-thread, durable), `costModel` and `policyOwner`. A task request carries the selected location; a router binds it to the in-browser harness (sandbox), the hosted agent (cloud) or a bridged local agent (local). The UI shows the descriptor before the first run and whenever it changes. Org policy can remove locations. Promotion from sandbox to local is a new run with a copy step, not a silent widening of the same run.

## Dependencies and prerequisites
- Agent definitions (RM-05) so a location can be a saved default.
- Command review (RM-10) so local runs can apply stricter approval policy.
- Clear cost attribution for cloud runs (RM-02).
- Admin policy surface (RM-01) for organisational restrictions.

## Security, privacy and permissions
- Default to the least-privileged location for new or untrusted agents.
- Local access must be scoped to granted paths, revocable, and logged.
- Cloud runs move data to the server; disclose what leaves the device, consistent with the existing privacy docs.
- The sandbox must stay network-isolated, matching the current harness rule.
- A web page or mini app must never be able to request a location change.

## User experience considerations
- One location control near the composer or in the agent card, with a plain summary such as "Sandbox: no network, files vanish when the chat closes".
- A clear, separate confirmation for local access.
- Show the location on every result so history explains where work happened.

## Master Harness connections

- HP-09 supports different file, network and credential limits for each location.

## Implementation phases
1. Disclose the current location for every chat (read-only).
2. Location descriptor and selector for the built-in agent: sandbox versus none.
3. Cloud location through the hosted agent, with cost disclosure.
4. Local location through bridged agents, with path grants and revocation.
5. Org policy restrictions and promotion between locations.

## Acceptance criteria
- Every run records its location, and the record matches the runtime that executed it.
- A sandbox run cannot reach the network or another thread's workspace (existing harness tests extended).
- Local access is limited to granted paths and revocation takes effect before the next command.
- An org policy that disallows a location removes it from the selector and the server refuses it.

## Testing and verification
Extend the existing workspace-jail tests; add routing tests per location; add policy enforcement tests on both client and server; run manual verification on Windows, macOS and Linux for local bridges; add privacy checks that confirm what data leaves the device for cloud runs.

## Prototype and demonstration opportunities
- R3 sketch: a location selector mock with the descriptor summary for each option.
- Demonstration script contrasting the same task in sandbox and local modes, using synthetic files only.

## Education and onboarding
- Explainer: where your agent's work actually happens.
- Safety guide: choosing the least-privileged location.
- Admin guide: restricting locations for a team.
- Feedback prompt: which tasks people would never run locally.

## Research notes, sources and open questions
- Will the cloud location be the existing hosted agent or a new runtime as part of Thunderbolt Cloud?
- Does sandbox mean the in-browser harness only, or also server-side containers?
- How are credentials provided to a cloud run without syncing them, given the docs' rule that credentials never sync?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [in-browser-agent-harness.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/in-browser-agent-harness.md), [Connections](https://www.thunderbolt.io/docs/using/connections/).
