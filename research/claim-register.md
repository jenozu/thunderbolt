# Claim register — instructor desk research
Access date: 2026-12-16. No personal tests have been performed. The homepage showed v0.1.180; live documentation is not pinned to that release.

| ID | Exact bounded claim | Status | Source | Version/date | Conditions | Used in |
|---|---|---|---|---|---|---|
| C001 | Thunderbolt documents a built-in assistant and ACP-compatible external agents. | officially documented | [S002](https://www.thunderbolt.io/docs/) | 2026-12-16 | compatible deployment and agent | S1 |
| C002 | The built-in assistant can use configured MCP servers with a tool-capable model; external agents use their own tools. | officially documented | [S003](https://www.thunderbolt.io/docs/using/connections) | 2026-12-16 | configuration and model support | S1 |
| C003 | The product documents device-first storage and optional sync; encryption and metadata conditions must be checked. | officially documented | [S004](https://www.thunderbolt.io/privacy/) and [S002](https://www.thunderbolt.io/docs/) | 2026-12-16 | deployment and settings; docs differ in phrasing | S1 |
| C004 | External inference, agents and tools can receive user-selected data; their retention rules apply. | officially documented | [S004](https://www.thunderbolt.io/privacy/) | 2026-12-16 | depends on route | S1 |
| C005 | Upstream is licensed under MPL 2.0. | officially documented | [S005](https://github.com/thunderbird/thunderbolt) | 2026-12-16 | inspect actual files and third-party licenses | Track B |
| C006 | Native background agents and computer use are described as exploratory roadmap items. | planned | [S006](https://www.thunderbolt.io/roadmap/) | 2026-12-16 | no delivery guarantee; external agents may differ | S1 |
| C007 | Existing consumer subscriptions can fund a particular external agent route. | unverified | [A01](../deliverables/02-technical-writing/article-ideas.md) | pending | verify provider terms, authentication and billing | S2, S4 |
| C008 | Split-screen chat and child threads in our proposed form are upstream functionality. | unverified | [Innovation backlog](../docs/INNOVATION_BACKLOG.md) | pending | independent proposals, not shipped claims | Track B |
| C009 | The upstream architecture map describes React/Vite, Tauri, local SQLite, Bun/Elysia, PostgreSQL and PowerSync. | officially documented | [S010](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/README.md) | 2026-12-16 | moving main; not a verified pinned build | Track B |
| C010 | Standalone mode and encryption defaults are consistent across versions and deployments. | unverified | S002, S004, S010 | 2026-12-16 | documentation wording differs; investigate actual settings | S1, Track B |

Statuses: tested; officially documented; planned; unverified; contradicted. General technology concepts and interpretations are labeled in lessons, not promoted to product claims. Recheck before publication.
