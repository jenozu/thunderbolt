# RM-09 — Computer use

## Plain-language explanation
Computer use means an agent operating ordinary applications the way a person would: looking at the screen, clicking and typing. The roadmap describes exploring this so an agent could finish tasks that span several windows, even in apps that have no Thunderbolt connection. It is framed as exploratory.

## User problems addressed
- Many applications have no API or MCP server, so agents cannot help with them.
- Multi-window tasks (copy from one app, enter into another) are tedious and error-prone.
- Users need to see and control what an agent does on their machine.

## Practical use cases
- Transfer details from an email into a desktop app with no integration.
- Fill a legacy internal form after the user reviews the values.
- Reproduce a bug report by following steps in a desktop application.

## Existing Thunderbolt capabilities
- **Not found:** computer-use tools, screen capture for agents, or input automation at the pinned revision.
- **Available:** a Tauri desktop shell for macOS, Windows and Linux ([Apps and sync](https://www.thunderbolt.io/docs/using/apps-and-sync/)).
- **Available (experimental):** an in-app browser panel with private sessions on macOS and Windows, which has not had a full privacy or security review ([In-app browser](https://www.thunderbolt.io/docs/features/webview/)).
- **Available:** external ACP agents bring their own tools; an agent that supports computer use could already run on the user's machine through a bridge, outside Thunderbolt's control.
- **Planned:** exploratory computer use (official roadmap, Q1 2027).

## Relevant competing implementations
Unverified in this checkpoint.
- Several model providers expose computer-use tools that return screenshots and accept mouse and keyboard actions, usually recommended inside a virtual machine.
- Browser agents operate a dedicated browser with user takeover for sign-ins and payments.
- Desktop automation agents commonly gate access per application and keep browsers read-only.

## Technical feasibility
Technically possible with a native shell, but the hardest roadmap item to make safe. It needs OS-level permissions (accessibility, screen recording), per-application scoping, a reliable visual model, and strong defences against instructions embedded in on-screen content. Two delivery paths exist: native tools in the desktop shell, or support for external ACP agents that already implement computer use, with Thunderbolt providing approvals and visibility. Preliminary rating: high risk; recommend the external-agent path first.

## Proposed architecture
Proposed, not Thunderbolt's architecture. Start by treating computer use as a capability of an external agent running in a chosen location (RM-06), with Thunderbolt providing per-application grants, an action log and command review (RM-10) for each action class. A later native path would add a desktop-shell tool with: per-app grants by tier (view only, click only, full), a visible activity indicator and stop control, screenshot redaction for sensitive windows, and a rule that browsers default to view-only. Prefer a virtual machine or isolated session location for anything untrusted.

## Dependencies and prerequisites
- Execution locations (RM-06), especially an isolated virtual desktop option.
- Command review (RM-10) adapted to UI actions.
- OS permission flows per platform.
- A security review comparable to the one the in-app browser still awaits.

## Security, privacy and permissions
- On-screen text, emails and web pages can contain instructions; the agent must treat them as data.
- Never let the agent enter passwords, payment details or approve OS permission prompts.
- Screenshots may contain sensitive data; minimise retention and avoid syncing them.
- Grants must be per application, time-bounded and revocable.

## User experience considerations
- Persistent indicator while the agent controls the machine, with a stop key.
- A readable action log with screenshots on request.
- Takeover: the user can pause and act, then hand control back.

## Master Harness connections

- HP-08 applies to irreversible actions, such as submitting a form.
- HP-04 supports clear limits on unattended control.
- HP-09 treats on-screen content as untrusted.
- The specification does not cover computer use itself.

## Implementation phases
1. Research: platform permission models and threat model.
2. Support and approvals for external agents with computer-use capability.
3. Isolated virtual desktop location for experiments.
4. Native per-application tool with tiers, only after review.

## Acceptance criteria
- No action is possible in an application without an active grant.
- Stop halts input automation immediately and is always visible.
- Credential and payment fields are never filled by the agent.
- Every action appears in a log tied to the run.

## Testing and verification
Threat-model review; injection tests with adversarial on-screen text; permission revocation tests; manual tests per platform; red-team scenarios using the upstream red-team harness approach where applicable.

## Prototype and demonstration opportunities
- R3 sketch: per-application grant and action-log UI only, with no automation.
- Write-up comparing native and external-agent delivery paths.

## Education and onboarding
- Explainer: what computer use is and why it is risky.
- Safety guide: grants, takeover and stop.
- Community feedback: which apps without integrations matter most.

## Research notes, sources and open questions
- Is native computer use intended, or support for agents that provide it?
- Which platforms first, given the in-app browser is tested on macOS only?
- What review gates would Thunderbolt require before release?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [In-app browser](https://www.thunderbolt.io/docs/features/webview/), [tauri-shell.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/tauri-shell.md).
