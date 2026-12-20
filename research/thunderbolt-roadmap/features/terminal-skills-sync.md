# RM-11 — Skills and synced settings in the terminal app

## Plain-language explanation
Thunderbolt has a separate terminal client, a coding agent that runs in a command line. This roadmap item would let that client use the same skills as the main app, sync its settings across devices, and summarise earlier messages in long sessions so people can keep working without starting over.

## User problems addressed
- Skills written in the app are not available in the terminal.
- Terminal settings must be recreated on each machine.
- Long terminal sessions run out of context.

## Practical use cases
- Use a team's code review skill both in chat and in the terminal.
- Set up the terminal once and have profiles follow you to another machine.
- Continue a long debugging session after its context fills.

## Existing Thunderbolt capabilities
- **Available:** a terminal client for Apple Silicon Macs and Linux, installable from the desktop app or from source ([Apps and sync](https://www.thunderbolt.io/docs/using/apps-and-sync/)).
- **Upstream:** the terminal README documents automatic context compaction at about 80% of the window and a `/compact` command with optional focus instructions ([cli/README.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/cli/README.md)).
- **Upstream:** the README states profiles, selected models and account authentication are local to the installation and not synced.
- **Upstream:** a skill tool exists in the terminal agent (`cli/src/agent/skill-tool.ts`); whether it reads the user's synced app skills was not confirmed.
- **Planned:** skills, synced settings and summarisation in the terminal (official roadmap, Q2 2027).

## Relevant competing implementations
Needs investigation.

## Technical feasibility
Summarisation appears already present in the source at the pinned revision, which suggests part of this item may already be shipping or close. Settings sync would need the terminal to join the account's sync model, which it does not use today. Needs confirmation against releases.

## Proposed architecture
Needs investigation.

## Dependencies and prerequisites
- Account sign-in and sync support in the terminal client.
- Credential handling consistent with the rule that credentials never sync.

## Security, privacy and permissions
- Synced terminal settings must exclude keys and tokens, matching the app's policy.

## User experience considerations
Needs investigation.

## Master Harness connections

- HP-05 relates to keeping context focused. Upstream already compacts long terminal conversations.

## Implementation phases
Needs investigation.

## Acceptance criteria
Needs investigation.

## Testing and verification
Needs investigation.

## Prototype and demonstration opportunities
Needs investigation.

## Education and onboarding
- Explainer: the terminal client versus the app.
- Tutorial: sharing one skill between chat and terminal, once supported.

## Research notes, sources and open questions
- Which parts of this item are already released, given compaction is documented in the CLI README?
- Does the terminal skill tool read app skills today?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [cli/README.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/cli/README.md).
