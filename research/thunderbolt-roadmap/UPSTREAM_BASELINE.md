# Upstream baseline

Source inspected: [thunderbird/thunderbolt at 109590d](https://github.com/thunderbird/thunderbolt/tree/109590d1e66521391ab2a577c8948a5a46285920), release v0.1.181, on 2026-12-17. This was a targeted read of source and documentation. Nothing was built or run, and "not found" means not found in the searches performed.

## Architecture observed
| Area | Finding |
|---|---|
| Clients | Web, desktop and mobile share a React codebase; Tauri provides the desktop and mobile shell; the terminal client is separate |
| Data | Local database first, with optional encrypted cross-device sync through PowerSync |
| Agents | Built-in assistant plus external agents over ACP, including peer-to-peer bridges |
| Tools | MCP servers, skills and Google or Microsoft integrations |
| Execution | Browser harness with a workspace for each thread; backend-hosted agent; external agents run wherever they are hosted |
| Mini apps | Embedded web apps with context, tools and an SDK |
| Usage | Server ledger for managed models; own-key models are not metered |
| Administration | Access, identity, groups, shared resources, policies and audit |

## Licensing boundary
Community code is MPL 2.0. The `admin/` directory is explicitly UNLICENSED, with its license to be decided. Do not copy or adapt that directory. Third-party notices also apply. This is a research note, not legal advice.

## Findings that change the roadmap analysis
- Enterprise administration is already extensive, so its remaining roadmap scope needs clarification.
- The terminal client already compacts long conversations, which overlaps with the Q2 2027 item.
- Mini apps already send a fresh view with every message; a summary of changes between messages was not found.
- Separate account storage exists, but only one account is active at a time.
- Automations are saved prompts. No schedule or event trigger was found.

## Documentation discrepancy to check
The FAQ says end-to-end encryption is always on, while the introduction describes it as optional. Confirm the current behaviour before publishing a privacy claim.

## Not yet verified
- A reproducible local build and the upstream test suite.
- Live behaviour of agents, permissions, sync and usage limits.
- Competitor behaviour noted on feature pages.
