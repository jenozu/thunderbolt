# W12.03 — Official roadmap research checkpoint

Date: 2026-12-19. Internal research; not publication approval. Baseline: PR #16 merged at 3d1049a58f90a8b88d0f6ff0dbf4dce394842ecc. Existing canonical inventory and feature pages retained; this supplement records verification and corrections for coordinator reconciliation. No Master Harness work.

## Verified inventory
Compared all 13 titles, order, quarters and meaning against S1 and existing roadmap.json. No inventory changes required. All targets are plans, not release commitments.

| Ref | Official title | Quarter | Intent (paraphrase) | Evidence and remaining gap |
|---|---|---|---|---|
| RM-01 | Enterprise admin | Q4 2026 | Ready-to-use team onboarding | Partial: S3/S4/U1; first-run completeness untested |
| RM-02 | Token and cost tracking | Q1 2027 | Personal usage and team budget visibility | Partial: U2/S5; own-key usage outside managed ledger |
| RM-03 | Mini apps that follow your work | Q1 2027 | Context-aware app interaction | Partial: U3; fresh snapshots exist, delta semantics unconfirmed |
| RM-04 | Temporary chats and retention controls | Q1 2027 | Ephemeral conversations and expiry | Foundation: U4/S6; durable chat save exists, ephemeral mode unverified |
| RM-05 | Create your own agents | Q1 2027 | Reusable task-specific agents | Foundation: S2/S4; external agent registration is not a native reusable definition |
| RM-06 | Choose where your agent works | Q1 2027 | Select execution environment | Partial: U5/U6/S2; unified selector unverified |
| RM-07 | Switch between workspaces | Q1 2027 | Concurrent isolated account sessions | Foundation: U7; existing account switch reloads |
| RM-08 | Background agents | Q1 2027 | Event-driven or scheduled unattended work | Foundation: U8/S6; saved prompts and schedule metadata are not proof of scheduler |
| RM-09 | Computer use | Q1 2027 | Operate otherwise unconnected desktop apps | Not found in prior targeted search; U5 is browser filesystem execution, not desktop control |
| RM-10 | Automatic command review | Q2 2027 | Model-assisted command approval | Foundation: U4; permission handling is not second-model review |
| RM-11 | Skills and synced settings in the terminal app | Q2 2027 | Shared skills/settings and longer sessions | Partial: U6/U9/S7; compaction documented, ACP skill delivery implemented, standalone sync absent |
| RM-12 | Mini app marketplace | Q2 2027 | Discover suitable app templates | Foundation: U10/U11; configured registry and SDK, marketplace unverified |
| RM-13 | Thunderbolt Cloud | Q2 2027 | Managed hosted product | Foundation: U12/S5/S7; commercial offering not announced as available |

## Four outstanding feature investigations

### RM-01
S3/S4 describe access administration and shared resources. U1 describes admission checks on session creation and subsequent access, invitations, SCIM and identity-provider-managed membership. Existing group grants are not an independent network authorization boundary. Remaining question is the exact first-login experience and release acceptance scope, not whether administration exists. Validate with synthetic new member, allowed/denied groups, revoked access and configured model availability; do not copy admin code. U13 explicitly excludes admin/ from MPL grant.

### RM-11
U6 documents local profiles and authentication without PowerSync, automatic compaction around 80% of context, manual compaction and supported binary platforms. U9 directly implements read-only skill resolution from definitions delivered during ACP session setup; this does not establish standalone CLI access to synced app skills. S7 documents optional CLI device registration, disabled by default. Proposed validation: inspect version and platform, test standalone versus ACP skill availability with harmless instructions, verify local settings isolation, and test compaction with a local model or approved non-charging route. Do not assert shipped binary parity from source alone. Ask whether roadmap scope is standalone skill sync, settings sync, or wider compaction improvements.

### RM-12
U10 describes origin-bearing embedded apps and WebMCP bridge; U11 confirms SDK, starter and finance example, plus host-origin configuration. Existing deployment registry is not a marketplace. Proposed independent research criteria: discover a template without executing it; disclose origin, publisher and requested capabilities; require explicit approval for installation and tool execution; verify denial and revocation. These are proposed trust requirements, not official product commitments. Ask whether catalog is centrally curated, organization-specific or federated, and whether discovery and installation are distinct.

### RM-13
S5 explicitly says no paid/hosted version currently; S7 says published clients target a public service. Distinguish public service infrastructure from the planned commercial product; availability, enrollment and entitlement of that service were not tested. U12 documents managed inference admission, price and quota checks, direct and confidential routes. Existing deployment capabilities are building blocks, not evidence of commercial launch. Do not infer pricing, tenancy design, SLA, hosting region or launch date. Ask which services and models will be included, how search data is handled, and how billing, account migration and escrow differ from self-hosting.

## Contradictions and corrections
- S2 calls encryption optional; S6 and S7 explicitly distinguish optional device sync from mandatory encryption of covered synced fields. S6 explains the old toggle was removed. Structural metadata remains readable, legacy plaintext is not retroactively encrypted, and optional organizational escrow permits offline decryption. Prefer detailed security documentation; no runtime verification.
- S5 describes no hosted product while S7 mentions a public backend. Distinguish service infrastructure from commercial offering; ask maintainers for precise access status.
- S5 describes recovery phrase as sole recovery path, while S6/S7 describe enrolled sync passkeys as another path. Use the more detailed guidance with eligibility caveat.
- S6 lists automation schedule times among encrypted fields. U8 confirms default saved prompts, but neither establishes scheduled execution while closed. Prior negative search must remain qualified.
- S2/S5 broadly describe MPL licensing; U13 explicitly excludes admin/ at pinned revision. Do not reuse that directory.
- S6 says confidential usage counts return from device and may be underreported by a modified client; U12 describes enclave usage reporting. Distinguish report origin from client transport; verify exact trust boundary before making billing integrity claims.

## Source register
Official pages retrieved 2026-12-19; upstream files fetched at pinned revision 109590d1e66521391ab2a577c8948a5a46285920 on 2026-12-19. Upstream baseline is intentionally stable, not a claim about latest release.

- S1 https://www.thunderbolt.io/roadmap/ — inventory and target quarters.
- S2 https://www.thunderbolt.io/docs/ — architecture and introductory claims.
- S3 https://www.thunderbolt.io/docs/admin/users-and-access/ — access administration.
- S4 https://www.thunderbolt.io/docs/admin/organization-resources/ — shared resources.
- S5 https://www.thunderbolt.io/docs/faq/ — product availability, cost and limits.
- S6 https://www.thunderbolt.io/docs/admin/security-and-privacy/ — storage, encryption, escrow, usage.
- S7 https://www.thunderbolt.io/docs/using/apps-and-sync/ — platforms, sync, CLI registration and public backend.
- U1 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/identity-and-access.md
- U2 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/backend/src/db/inference-usage-schema.ts
- U3 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/mini-apps/mini-app-context-note.ts
- U4 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/chat-runtime.md
- U5 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/in-browser-agent-harness.md
- U6 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/cli/README.md
- U7 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/lib/local-data-owner.ts
- U8 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/defaults/automations.ts
- U9 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/cli/src/agent/skill-tool.ts
- U10 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/mini-apps.md
- U11 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/miniapps/README.md
- U12 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/managed-inference.md
- U13 https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/LICENSING.md

## Coordinator handoff and verification boundaries
Inventory verification and four targeted research gaps addressed at documentary level. Existing nine feature assessments retained, with targeted source rechecks above. No exhaustive absence proof, competitor verification, upstream build, live account test, paid inference or release binary verification. Keep R0.07/R0.08 open; coordinator may review R0.09 against this supplement, without marking architecture or runtime phases complete. No application, storage, deployment, checklist or shared canonical data edits; coordinator owns reconciliation into feature pages and roadmap.json. Hosted CI should run because this file is within research/thunderbolt-roadmap/**; record actual run results in PR. Protected preview verification is separate from research correctness. No merge.
