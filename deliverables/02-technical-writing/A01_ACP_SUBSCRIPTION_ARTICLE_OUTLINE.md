# A01 — Article outline and editorial release gate

**Candidate title:** Can Thunderbolt Use Your Existing ChatGPT or Claude Subscription?

**Status:** outline only — not owner-tested, not approved for external publication. Companion: [D02 / A01 research](../../docs/D02_A01_ACP_SUBSCRIPTION_RESEARCH.md).

## Reader promise
Explain when a *real* external ACP agent can use a first-party subscription-backed coding assistant, which billing path it actually chooses, what ACP does **not** guarantee and why Claude's third-party rules demand caution.

## Article structure
1. **Hook (100–150 words):** You already pay for AI: can you use that access in a separate workspace?
2. **What Thunderbolt connects (180 words):** show chat client → ACP agent → provider; explain ACP vs MCP and tool execution locality.
3. **Codex with ChatGPT (250 words):** official Codex sign-in, maintained ACP adapter login options, plan/shared limits and separate API-key charges; report actual test evidence when available.
4. **Claude Code with Claude (250 words):** native subscription login; SDK ACP adapter; Anthropic's published third-party credential restrictions; distinguish developer product use, customer-owned process and unverified interpretation. Explicitly no bypass instructions.
5. **Reproducible demo (screenshots after test; 250 words):** exact software versions, sandbox task, permitted login, before/after usage and API billing, tool permission, errors and incomplete evidence.
6. **Security/limitations (180 words):** where code executes, attachments, auth custody, secret handling, remote agent, availability and rate limits, feature differences.
7. **Decision and conclusion (120 words):** evidence status table; no blanket promise of zero extra spend.

## Source priority
- [Thunderbolt — Connections](https://www.thunderbolt.io/docs/using/connections)
- [OpenAI — Codex with ChatGPT](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)
- [OpenAI — Shared ChatGPT/Codex limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)
- [OpenAI — Using a ChatGPT plan in other apps](https://help.openai.com/en/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites)
- [Codex ACP adapter authentication](https://github.com/agentclientprotocol/codex-acp/blob/main/docs/authentication.md)
- [Anthropic — Claude Code legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)
- [Claude ACP adapter](https://github.com/agentclientprotocol/claude-agent-acp/blob/main/README.md)

**Publication gate:** owner has completed permitted firsthand tests, redacted proof of funding path, confirmed Anthropic interpretation (or excluded that route from positive claim), approved article language and authorized external publication. Absence of billing growth in a quick check does not prove no deferred charge.

**Suggested diagram caption:** “ACP standardizes the interface to an agent. Subscription eligibility comes from the provider's authorization and the agent's configured billing route—not ACP.”
