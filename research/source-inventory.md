# Instructor source inventory
Reviewed 2026-12-16; no owner observations or local tests. Live documentation may change; pin the installed version for testing.

| ID | Source | Evidence and limitations |
|---|---|---|
| S001 | [Homepage](https://www.thunderbolt.io/) | Positioning, download routes, v0.1.180 shown, privacy and model-choice summary. |
| S002 | [Introduction](https://www.thunderbolt.io/docs/) | Built-in assistant, model and agent routes, local database, deployment and license statements. |
| S003 | [Connections](https://www.thunderbolt.io/docs/using/connections) | MCP and ACP boundaries, setup, permissions and connection conditions. |
| S004 | [Privacy](https://www.thunderbolt.io/privacy/) | Local-first storage, sync encryption and external-service boundaries; compare deployment settings. |
| S005 | [Upstream source](https://github.com/thunderbird/thunderbolt) | MPL-2.0 and documented development/architecture map. |
| S006 | [Roadmap](https://www.thunderbolt.io/roadmap/) | Plans, not commitments or tested features. |
| S007 | [Releases](https://github.com/thunderbird/thunderbolt/releases) | Version-specific changes; builds may be unstable. |
| S008 | [ACP](https://agentclientprotocol.com/get-started/introduction) | Agent Client Protocol; v1 latest and v2 preview listed. Implemented version not established. |
| S009 | [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/index.mdx) | General protocol, revision 2026-07-28; implemented version not established. |
| S010 | [Architecture map](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/README.md) | Starting point for upstream code investigation; no local baseline yet. |

Open: deployment-specific E2EE defaults, actual supported clients on the owner's platform, adapter versions, billing and subscription eligibility, and precise upstream conversation data model. Personal testing log remains empty.

Additional upstream references reviewed 2026-12-16:
- S011 [Chat runtime](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/chat-runtime.md) — documented request lifecycle; no pinned build verified.
- S012 [Frontend structure](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/development/frontend-structure.md) — code navigation and conventions.
- S013 [Client auth and session](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/client-auth-and-session.md) — auth/session investigation starting point.
Documentation discrepancy: S010 describes standalone mode and always-on content encryption while S002 describes backend sign-in and optional E2EE; verify actual version, platform, mode and server settings. No claim of unconditional protection or offline availability.
