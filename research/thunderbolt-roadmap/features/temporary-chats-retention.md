# RM-04 — Temporary chats and retention controls

## Plain-language explanation
Some conversations should not be kept: a quick private question, or something sensitive. This roadmap item would add chats that stay out of history and never sync to other devices. For conversations people do keep, the team is exploring ways to choose when they expire.

## User problems addressed
- Sensitive questions end up in permanent, synced history.
- Deleting chats manually is tedious, and an open issue reports deletion slowing as history grows.
- Organisations may need retention limits for compliance.
- People are unsure what memory or search keeps after a deletion.

## Practical use cases
- Ask a one-off personal question that never appears in history or on other devices.
- Keep project chats for 90 days, then expire them automatically.
- An organisation sets a maximum retention for synced chats.

## Existing Thunderbolt capabilities
- **Available:** each device keeps a local database first; sync is per device and end-to-end encrypted ([Apps and sync](https://www.thunderbolt.io/docs/using/apps-and-sync/)).
- **Available:** attachments stay on the device and do not sync; deleting a conversation leaves an attached file in local storage until other cleanup happens ([Chat](https://www.thunderbolt.io/docs/using/chat/)).
- **Available:** saved memory and "reference earlier chats" can carry information between chats ([Memory](https://www.thunderbolt.io/docs/using/memory/)).
- **Upstream:** soft deletion via `deleted_at` columns across tables ([tables.ts](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/db/tables.ts)); local full-text search indexes chats and messages.
- **Upstream:** an open issue reports chat deletion becoming slow as history grows ([issue #1512](https://github.com/thunderbird/thunderbolt/issues/1512)).
- **Not found:** an ephemeral chat mode or an expiry policy.
- **Planned:** temporary chats and retention controls (official roadmap, Q1 2027; expiry described as exploratory).

## Relevant competing implementations
Unverified in this checkpoint.
- Several chat products offer temporary or incognito chats that are excluded from history and memory, sometimes retained briefly by the provider for safety review.
- Messaging apps offer disappearing messages with fixed timers.
- Enterprise tools offer org-level retention policies.

## Technical feasibility
Temporary chats are feasible but touch many subsystems, because "not in history" must also mean not in search indexes, not in memory, not in sync queues, not in exports, and attachments cleaned up. An in-memory or separate non-synced store is the cleanest approach. Expiry for kept chats needs a reliable deletion path that works across devices and respects encryption, and the performance issue in deletion matters here.

## Proposed architecture
Proposed, not Thunderbolt's architecture. A chat carries a `retention` attribute: `temporary`, `expires_at` or `keep`. Temporary chats live in a non-synced, non-indexed store, are excluded from memory writes and earlier-chat references, and are destroyed (with attachments) when closed or on app restart. Expiring chats sync normally and carry an expiry timestamp; each device deletes expired chats locally and the server removes expired ciphertext. Org policy can set a maximum retention. Model providers may retain data under their own terms, which the UI must state.

## Dependencies and prerequisites
- A complete inventory of where chat content persists (database, search index, memory, sync queue, attachments, exports, debug transcripts).
- Fast bulk deletion (issue #1512).
- Admin policy surfaces (RM-01).
- Workspace separation (RM-07) so policies apply per account.

## Security, privacy and permissions
- Be explicit that temporary means "not stored by Thunderbolt", not "not seen by the model provider".
- Temporary chats should not be usable by background agents or memory.
- Expiry deletion must be verifiable; leftover attachments are a known gap today.

## User experience considerations
- A clear temporary-mode indicator, distinct from normal chats.
- Warn before closing a temporary chat that it will be lost.
- Show expiry dates in the sidebar and allow extending them.

## Master Harness connections

- No direct pattern applies. Durable agent records would need to exclude temporary chats.

## Implementation phases
1. Persistence inventory and deletion-performance investigation.
2. Temporary chats in a non-synced, non-indexed store, excluded from memory.
3. Per-chat expiry with cross-device deletion.
4. Org retention policy.

## Acceptance criteria
- After closing a temporary chat, no trace remains in the database, search index, memory, sync queue or attachment store.
- A temporary chat never appears on another device.
- Expired chats are deleted on all synced devices and on the server.
- The UI states what model providers may retain.

## Testing and verification
Forensic tests that inspect every local store after a temporary chat; sync tests with two devices; expiry tests with a controlled clock; deletion performance benchmarks against large histories; privacy review.

## Prototype and demonstration opportunities
- R1 deliverable: a persistence map diagram of every store a chat touches.
- R3 sketch: temporary-mode and expiry UI states.

## Education and onboarding
- Explainer: what temporary really means, including provider retention.
- Guide: setting retention for your chats.
- Admin guide: org retention policy.

## Research notes, sources and open questions
- Do debug transcripts or telemetry capture chat content that would need exclusion?
- Should temporary chats allow attachments at all?
- How does expiry interact with exports and backups?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [Apps and sync](https://www.thunderbolt.io/docs/using/apps-and-sync/), [Memory](https://www.thunderbolt.io/docs/using/memory/), [issue #1512](https://github.com/thunderbird/thunderbolt/issues/1512).
