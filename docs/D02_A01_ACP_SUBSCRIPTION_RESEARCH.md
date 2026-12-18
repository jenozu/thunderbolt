# D02 / A01 — ACP & Existing Subscription Research

Research date: **2026-12-17**. Status: **source-backed desktop research; owner execution outstanding**. This is a documentation-only checkpoint. No authentication, inference, billing, CLI execution or Thunderbolt instance tests were performed for this report. Do not publish publicly until owner approval and end-to-end verification.

## Executive answer

Thunderbolt documents external Agent Client Protocol (ACP) agents including Codex and Claude Code. A user can point a chat to an external ACP agent; that agent supplies its own model and tools. ACP is a transport/interface contract, **not** a provider subscription or exemption from metered charges. [Thunderbolt connections](https://www.thunderbolt.io/docs/using/connections).

**Codex**: OpenAI documents signing in to Codex with a ChatGPT account and consuming the ChatGPT plan's allowance instead of an API key's metered billing. The maintained `agentclientprotocol/codex-acp` adapter advertises `chat-gpt`, optionally `chat-gpt-device-code`, and `api-key` methods. This provides a credible subscription route for a **personal, authorized, local** ACP setup, but a working end-to-end Thunderbolt session, token routing, actual incurred charges, and feature fidelity remain **unverified**. OpenAI also offers separately authorized Sign in with ChatGPT plan usage for participating apps; do not assume generic OAuth, sign-in-only access, or ACP alone authorizes plan usage. Sources: [OpenAI Codex plan](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), [ACP Codex authentication](https://github.com/agentclientprotocol/codex-acp/blob/main/docs/authentication.md), [OpenAI third-party plan rules](https://help.openai.com/en/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites).

**Claude Code**: Anthropic documents subscription-based Claude Code login and an ACP adapter exists. **Critical limitation:** Anthropic's legal guidance says Claude subscription OAuth is for ordinary use of Claude Code and native Anthropic applications and prohibits third-party developers from offering Claude.ai login in their own apps or routing subscription credentials on behalf of users. Its separately stated product-embedding requirements do not resolve all implications for a user-operated Thunderbolt bridge. Do **not** assert that a third-party Thunderbolt ACP integration is approved for subscription-funded calls without clarification from Anthropic/Thunderbolt. Do not extract/copy cookies or OAuth tokens, wrap subscription credentials into an API-like service or pool them for others. Sources: [Claude Code legal and compliance](https://code.claude.com/docs/en/legal-and-compliance), [Claude Code overview](https://code.claude.com/docs/en/overview), [Claude ACP adapter](https://github.com/agentclientprotocol/claude-agent-acp/blob/main/README.md).

## Architecture and boundaries

```text
Thunderbolt chat UI (history / attachments)
    -> ACP client -> reachable ACP agent / local Thunderbolt bridge
                      -> Codex app-server / Claude Agent SDK-backed adapter
                      -> provider's own authenticated model service
                      -> plan allowance OR API/provider billing, as actually configured
```

The agent's execution environment and file permissions matter: tools run **where the agent runs**, not necessarily on the user's browsing device. A Thunderbolt chat using an external agent does not inherit Thunderbolt's built-in model picker or MCP tools; the agent brings its own. A local command must be bridged to a reachable ACP endpoint. Thunderbolt documents **Settings > Agents > New Agent**, WebSocket endpoint or pairing ticket, with `thunderbolt acp --transport iroh -- thunderbolt acp serve` as its example bridge syntax. This example **does not by itself demonstrate bridging arbitrary Codex/Claude adapter commands**; inspect bridge documentation/CLI help and perform an actual handshake before claiming that flow. [Thunderbolt connections](https://www.thunderbolt.io/docs/using/connections).

ACP communicates client ↔ agent (sessions, prompts, permissions). MCP connects agents/assistants to tools and data. Neither protocol defines provider subscription eligibility. ACP agent adapters vary by version and exposed capability. [ACP registry compatibility matrix](https://github.com/agentclientprotocol/registry/blob/main/.protocol-matrix/latest.md).

## Auth, charges, allowances and limitations

| Route | Documented auth | Funding/limits | Confidence / unresolved |
|---|---|---|---|
| Codex first-party CLI | Interactive ChatGPT account sign-in or API key | Account sign-in uses eligible plan allowance; API key routes to separately billed API; usage varies by plan | Officially documented; personal testing pending |
| Maintained Codex ACP adapter | `chat-gpt` browser, `chat-gpt-device-code` if client offers URL elicitation, `api-key` (including `CODEX_API_KEY` then `OPENAI_API_KEY`), optional gateway | Underlying chosen auth route determines billing; ACP itself does not | Adapter documented; Thunderbolt UI handshake and funding not verified |
| Claude Code native | Claude account OAuth or API/provider auth, subject to environment and account eligibility | Subscription allowance when legitimately signed in; API/provider paths billed separately; extra usage/limits depend on current account configuration | Native docs support; third-party routing authorization unresolved |
| Claude ACP adapter | ACP bridge backed by Claude Agent SDK/Claude Code | **Do not infer** subscription entitlement from adapter existence | Implementation exists; legal/commercial scope must be clarified before claiming subscription-funded Thunderbolt use |
| Thunderbolt built-in assistant | Configured provider/model settings or deployment-supplied agent | Separate settings/provider billing or deployment entitlement | Not covered by ChatGPT/Claude subscription merely because Thunderbolt supports ACP |
| Sign in with ChatGPT in participating apps | Explicit OpenAI flow and plan-usage consent where available | Shared plan limits/credits subject to opt-in, plan eligibility and app controls; app fees may apply | Not synonymous with all Codex ACP paths or a guarantee Thunderbolt is a participating app |

OpenAI updated its shared-usage policy in December 2026: ChatGPT/Codex usage may share allowances, with five-hour and weekly limits on Plus and weekly limits on specified Pro tiers. Plan, model, tasks, workspace policy and credits affect allowance. Check **Settings > Usage** at test time, disable optional paid credits/auto-reload where available, and halt at cap, upgrade or buy-credit prompts. [Shared limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits), [App access and separate fees](https://help.openai.com/en/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites).

**Do not claim zero incremental cost by default.** Subscription use consumes finite allowances; optional credits, extra usage, independent app fees, API keys, cloud infrastructure and third-party hosts may separately charge. `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `CODEX_API_KEY`, custom base URLs, provider proxies, managed configuration and account-selection ambiguity are funding red flags. Do not print values of credentials while inspecting them. [Claude Code overview](https://code.claude.com/docs/en/overview), [Codex ACP auth](https://github.com/agentclientprotocol/codex-acp/blob/main/docs/authentication.md), [OpenAI app limits](https://help.openai.com/en/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites).

OpenAI's new open-source Sign in with ChatGPT token-sharing route has narrower Responses API support (certain tools and parameters unsupported, different conversation-state semantics) than blanket API access. It should **not** be conflated with a working arbitrary ACP integration. [OpenAI preview limitations](https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations).

## Security and privacy boundaries

1. Authenticate only through official provider-controlled browser/device-code flows. Never transmit raw API keys, auth files, OAuth credentials, screenshots of secret-bearing pages or refresh tokens to Thunderbolt chat.
2. Determine where agent processes run, which device's filesystem and network they access, where transcript/attachments are stored, and whether a Thunderbolt cloud proxy or remote bridge participates. Local interface does not imply local inference or confidential data handling.
3. Use a disposable, non-sensitive sandbox repo and read-only/simple prompt first; require explicit approval for shell, repository writes and network access. Test denial/cancellation, connection loss and auth expiry.
4. Keep provider SDK/CLI and ACP bridge updated; pin versions and inspect dependencies; avoid abandoned adapters. In particular the older `zed-industries/codex-acp` repo was archived and points to `agentclientprotocol/codex-acp`. [Archived adapter](https://github.com/zed-industries/codex-acp).
5. Never imply Claude subscription tokens may legally power multi-tenant apps; obtain official clarification for the exact third-party scenario before publishing or attempting uncertain credential routing.

## Evidence labels and explicit gaps

- **Official documentation:** Thunderbolt ACP client model and bridge; Codex ChatGPT sign-in and its ACP adapter's advertised auth methods; Anthropic subscription login and its third-party limitations.
- **Maintainer documentation:** ACP registry and both adapters expose ACP interfaces. Features depend on versions and the client's implementation.
- **Not tested:** Thunderbolt running these adapters, owner account login, subscription attribution, API invoices showing unchanged balance, ACP session capabilities, Windows installation, remote/project constraints, supported paths for external agents, exact user-facing menus or all privacy boundaries.
- **Not a conclusion:** 'Claude Code subscription via Thunderbolt is permitted and free'; 'Thunderbolt itself offers Sign in with ChatGPT'; 'ACP lets anyone turn a consumer plan into an API'.

## Proposed safe owner testing — prerequisites and stop conditions

**No agent should execute these steps automatically or consume paid credits.** Use a private sandbox and record versions, operating system, local versus remote agent process, Thunderbolt deployment/desktop client, adapter releases and timestamps. Do not paste raw session logs before redaction.

- [ ] **Preflight:** Read latest official Thunderbolt, OpenAI and Anthropic terms. For Claude, seek confirmation that this *specific user-operated third-party ACP setup* is authorized before subscription-backed inference. If unclear, stop that branch; use documentation-only analysis. Check own plan eligibility and current usage.
- [ ] **Billing guard:** Confirm no API keys/paid provider overrides are selected or active in the target process; inspect only key *presence*, never values. Disable optional paid overages, credit auto-reload and extra usage if supported. Capture sanitized before-state of ChatGPT/Claude usage and separate API billing dashboards. If no non-charging fallback is available, stop.
- [ ] **Native Codex control:** On the owner's machine install from official distribution, record `codex --version`, sign in via official ChatGPT flow, verify account and authorization. Run one tiny, clearly bounded prompt without write/tool permissions. Record usage change and error/limit banner; **do not assume zero usage**.
- [ ] **Codex adapter capability:** Pin maintained `@agentclientprotocol/codex-acp` release. Read current auth guide. Inspect whether `chat-gpt` or device-code methods are exposed; confirm ACP protocol version, server launch and no API-key fallback. Avoid `NO_BROWSER` unless device-code explicitly works. Record handshake output with secrets removed.
- [ ] **Thunderbolt connection:** Inspect current `thunderbolt acp --help` and official guidance for connecting **this adapter**, rather than assuming the example `thunderbolt acp serve` command wraps it. Configure Settings > Agents > New Agent with a reachable, owner-controlled endpoint/pairing ticket. Verify connection, choose agent for a fresh chat, send one harmless question, then capture screenshots without secrets.
- [ ] **Attribution:** Compare the account's own Codex plan usage and separate OpenAI API billing immediately before and after; do not claim a balance difference proves an absence of delayed charges. If usage moves to API billing or the tool asks for a credit card/paid credits, terminate and document failure.
- [ ] **Claude control:** Only after terms clarified, try native `claude` login and one small, permission-restricted request, confirm it consumes intended subscription allowance rather than `ANTHROPIC_API_KEY`/Console credits. If authorization or billing ambiguous, do not attempt the ACP version.
- [ ] **Claude adapter:** If permitted, pin `@agentclientprotocol/claude-agent-acp`; compare published version to ACP client version, launch, authenticate only via Anthropic's own approved login, send the same bounded task, compare account usage and Console billing. Do not manipulate or forward OAuth tokens.
- [ ] **Capability/risks:** For each permitted agent test text output, tool approval/denial, resume, attachment handling, file-read boundaries, disconnection/reconnect and whether agent-side tools differ from Thunderbolt MCP. Optional comparison to original agent app with identical prompt and environment; report qualitative differences, **not** token efficiency without controlled measurement.
- [ ] **Document artifacts:** Date, version, test steps, screenshots, account/plan class, redacted configuration, usage screenshots, observed success/failure and caveats. Mark each test PASS / FAIL / BLOCKED / NOT RUN. No publication until owner reviews evidence.

### Test evidence template

| Test ID | Date/version/platform | Auth/funding selected | Before / after usage & billing | Observation (redacted) | Verdict |
|---|---|---|---|---|---|
| T01 Codex native | | | | | NOT RUN |
| T02 Codex ACP handshake | | | | | NOT RUN |
| T03 Thunderbolt + Codex | | | | | NOT RUN |
| T04 Claude legal clearance | | | | | BLOCKED pending confirmation |
| T05 Claude native | | | | | NOT RUN |
| T06 Thunderbolt + Claude | | | | | BLOCKED pending T04 |
| T07 permissions + boundaries | | | | | NOT RUN |
| T08 post-usage billing review | | | | | NOT RUN |

## Flagship article outline (do not publish yet)

**Working headline:** *Can Thunderbolt Use Your Existing ChatGPT or Claude Subscription? ACP, Authentication and Real Billing Boundaries*

1. **The question:** paying for AI chat subscriptions and wanting a unified workspace. Introduce a conditional, evidence-led answer rather than “free API.”
2. **Draw the stack:** Thunderbolt chat ↔ ACP ↔ external agent ↔ provider account/model. Contrast **ACP (client-to-agent)** and **MCP (agent-to-tool)**. Explain where execution runs.
3. **Codex route:** official ChatGPT authentication, ACP adapter options, plan allowances/shared limits, when API-key billing differs; distinguish participating-app plan usage from generic sign-in.
4. **Claude route:** native login versus Agent SDK ACP bridge; quote/paraphrase the current third-party restrictions with neutral interpretation; do not recommend unapproved credential workarounds.
5. **Hands-on setup and proof:** publish only after owner runs checklist; show redacted screenshots/version IDs, failed as well as passed conditions and before/after billing evidence.
6. **Security and limits:** remote filesystem access, bridges, provider privacy, API keys, feature gaps, permissions and expired login.
7. **Decision table and honest conclusion:** “documented”, “personally verified” and “blocked/unclear”; state who can benefit, unavoidable limits and remaining questions. Explicitly no universal cost guarantee.

Illustrations: two original conceptual diagrams (ACP vs MCP; account/billing decision tree). No vendor login screenshots or test claims until owner captures them.

## Coordinator handoff

- Workstream: **D02 / A01**, supports Phase 1 Session 2 and Phase 2 technical writing.
- Scope: documentation only; preserve feature freeze; no app changes, remote subscriptions, paid inference, public posting or merge.
- Evidence delivered: source-backed report, article outline, reproducible owner checklist with explicit STOP boundaries.
- Owner action: execute **Codex** test in controlled environment; seek **Claude policy clarification** first, then optionally test; return sanitized findings so a future documentation update can convert provisional claims into tested statements.
- Acceptance: sources linked, billing paths distinguished, clear security boundaries, tests marked unrun, no charges incurred by this research.
- Risks: vendor documentation changes; legal interpretation; third-party ACP/CLI compatibility; remote auth environment; configuration precedence; delayed metered charges; unsafe handling of tokens.
- Coordinator decision: retain D02 as **research checkpoint completed; hands-on validation pending**. D01 and owner learning remain primary; no innovation scope expansion.
