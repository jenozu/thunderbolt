# RM-07 — Switch between workspaces

## Plain-language explanation
Many people use one AI workspace for personal life and another for their job. This roadmap item would keep both accounts signed in on the same device and let the person move between them from a menu, while each keeps its own conversations, settings and connections strictly apart.

## User problems addressed
- Signing out and back in to change accounts interrupts work and risks mixing contexts.
- Work and personal data must stay separate for privacy and employer policy.
- People forget which account a conversation belongs to.
- Credentials and tool connections differ per account and must not leak across.

## Practical use cases
- A consultant keeps a personal account and a client's SSO workspace open and switches between them in one click.
- A developer tests a self-hosted deployment alongside their everyday account.
- A user keeps their personal memory out of their work account entirely.

## Existing Thunderbolt capabilities
- **Upstream:** each account that signs in on a device gets its own local data slot (database file, attachment store, link preview cache); the app opens only the signed-in account's slot, and the previous slot stays untouched until its owner signs in again ([local-data-owner.ts](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/lib/local-data-owner.ts)).
- **Upstream:** switching today happens when a session for another account appears: the app stops rendering, removes the previous owner's keys and device credentials, and reloads into the new slot. Only one slot is active per device.
- **Upstream:** an open issue reports that desktop and web cannot both hold an OIDC session in one browser because the session's device ID is write-once ([issue #1526](https://github.com/thunderbird/thunderbolt/issues/1526)).
- **Available:** credentials are device-local and never synced; sync is per device ([Apps and sync](https://www.thunderbolt.io/docs/using/apps-and-sync/)).
- **Planned:** simultaneous sign-in and menu switching with separate conversations and settings (official roadmap, Q1 2027).

## Relevant competing implementations
Unverified in this checkpoint.
- Messaging and productivity apps commonly support several signed-in workspaces with a switcher and per-workspace notifications.
- Browsers separate accounts with profiles that isolate cookies and storage.
- The isolation bar for Thunderbolt is higher because each slot also holds encryption keys and local-only secrets.

## Technical feasibility
The storage isolation already exists, which is the hardest privacy part. The open work is keeping more than one session and sync connection alive, or quickly resumable, without a full reload; handling device registration per account; and making background activity (notifications, future background agents) account-aware. Preliminary rating: moderate to high, dominated by auth, sync and end-to-end encryption key handling rather than UI.

## Proposed architecture
Proposed, not Thunderbolt's architecture. Treat a workspace as a binding of account, server, local slot, encryption keys and sync connection. Keep one active rendering slot (preserving the current isolation guarantee) but retain authenticated sessions for inactive slots so a switch avoids a new sign-in. Options to evaluate: fast reload into the other slot with a retained session (lowest risk), or concurrent sync for inactive slots (higher cost and risk). Every window and notification carries the workspace identity.

## Dependencies and prerequisites
- Resolution of per-account device identity (see issue #1526).
- E2EE key custody per slot without exposing inactive keys to the active slot.
- Account-aware background agents and notifications (RM-08).
- Admin policy: whether an org allows its workspace beside personal accounts (RM-01).

## Security, privacy and permissions
- No cross-slot reads: search, memory and mini apps must operate only on the active slot.
- Inactive-slot secrets must not be readable by the active slot's code paths.
- Clear visual identity to prevent sending work data to a personal model, or the reverse.
- Sign-out and device revocation must remain per workspace.

## User experience considerations
- A switcher showing account, organisation and server, with a distinct colour or icon per workspace.
- Warn when a pasted attachment or quote came from the other workspace.
- Keep the switch fast; show what will reload.

## Master Harness connections

- No direct pattern applies. This is primarily an authentication and storage problem.

## Implementation phases
1. Research: document slot, session and device-ID constraints; reproduce issue #1526.
2. Retained sessions for inactive slots with reload-based switching.
3. Switcher UI with workspace identity everywhere.
4. Account-aware notifications and background activity.
5. Evaluate concurrent sync only if measurements justify it.

## Acceptance criteria
- Two accounts on one device switch without re-entering credentials.
- No data from the inactive slot appears in search, memory, mini apps or exports of the active slot.
- Revoking one workspace's device does not affect the other.
- Encryption keys of the inactive slot are never loaded by the active slot.

## Testing and verification
Two-account end-to-end tests covering switch, sign-out, revoke and offline reload; isolation tests that query every local store after a switch; E2EE key-custody review; manual tests on desktop and web, including the issue #1526 scenario.

## Prototype and demonstration opportunities
- R3 sketch: a switcher mock with workspace identity cues.
- Isolation test plan published as a reusable checklist.

## Education and onboarding
- Guide: setting up personal and work workspaces safely.
- Explainer: what is separated and what is shared on a device.
- Admin note: policy for personal accounts on managed devices.

## Research notes, sources and open questions
- Does "stay signed in" mean concurrent sync or retained sessions with reload?
- How do SSO cookie sessions behave with two accounts in one browser?
- Should inactive workspaces receive notifications?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [local-data-owner.ts](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/lib/local-data-owner.ts), [client-auth-and-session.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/client-auth-and-session.md), [issue #1526](https://github.com/thunderbird/thunderbolt/issues/1526).
