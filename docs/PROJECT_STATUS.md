# Project status — 2026-12-16

**Current focus:** [Portfolio-first priorities and workstream register](PROJECT_FOCUS.md). Phase 1 firsthand learning and D01–D05 take precedence over optional tooling and innovation.

## Checkpoint
Phase 0 foundation established. Phase 1 discovery is next. The repository was verified private and initially contained only a minimal README.

- Owner assessment of Nat's openness: positive.
- Direct hiring confirmation / permission to share / specific priorities: not yet established; does not block initial research.
- Product testing: not started.
- Deliverables D01–D05: not started.
- Portfolio website: not built; no deployment.
- No external contact or public content authorized.

## Next session (1)
Read the official site, documentation, roadmap and linked source repository. Record exact sources, access dates, product positioning, capability status and questions. Write your own short description of what the product does. Do not treat any template as completed work.

Update this file and the [master checklist](MASTER_CHECKLIST.md) at each checkpoint.

## Innovation checkpoint (2026-12-16)
Owner approved a parallel innovation goal for daily AI use and portfolio differentiation. [Innovation backlog](INNOVATION_BACKLOG.md) established; split-screen chats and parent-child threads proposed as first MVP. Source/build/license validation and implementation remain pending. No application code changed. Original learning session and D01–D05 priorities are unchanged.

## Learning Hub application
Merged to `main` via [PR #1](https://github.com/jenozu/thunderbolt/pull/1), including the Research Workspace redesign ([PR #2](https://github.com/jenozu/thunderbolt/pull/2)). The protected [Learning Hub](https://thunderbolt-learning-hub.vercel.app/) is deployed; hosted build and browser checks passed at 60cdd44, and anonymous deployment privacy checks passed at bfae7b1. See [app implementation status](../learning-app/IMPLEMENTATION.md) for evidence and limitations. Educational and portfolio progress are unchanged.

## Expanded workspace vision (2026-12-16)
[Custom workspace specification](CUSTOM_WORKSPACE_SPEC.md) records the owner's expanded direction: reuse Voyages roadmap logic and Master Harness policies, task-linked side-by-side sessions with a pinned orchestrator, multi-monitor windows, cross-provider handoffs and verified weighted progress. Documentation only; upstream compatibility, implementation, provider access and tests remain pending. Existing Learning Hub and original portfolio scope unchanged.

## Scope Guardian (2026-12-16)
[Scope Guardian I12](SCOPE_GUARDIAN_SPEC.md) is documented and registered in Ideas Lab. An isolated standalone prototype exists in [draft PR #8](https://github.com/jenozu/thunderbolt/pull/8), separate from main. Acceptance of that prototype and native integration remain open; the Learning Hub only displays its concept.

## Structured conversation naming (2026-12-16)
I13 captures the owner's requirement for meaningful phase/task titles, stable conversation references and reliable retrieval. The [manual naming standard and future integration specification](CONVERSATION_NAMING_SPEC.md) is available now; native naming/search integration remains pending.

## Innovation workstream closure (2026-12-16)
Owner requested consolidation without new implementation. W05/W09–W11 are checkpointed: all I01–I13 are retained and individually described in [Ideas Lab source](PRODUCT_IDEAS.md), with full technical specifications and next-phase gates linked from [innovation backlog](INNOVATION_BACKLOG.md). W07 prototype remains with its assigned agent in draft PR #8. No PR merges or application implementation in this checkpoint. H0 architecture/licensing/session/auth/attachment feasibility is the next innovation phase only upon explicit reopening; H1 remains the first engineering candidate. Resume original Phase 1/Session 1, then Session 2, D01 and D02 per Project Focus. Manual conversation naming can be used now. No educational or implementation completion inferred.

## Learning Hub release integration — 2026-12-17
[Draft PR #10](https://github.com/jenozu/thunderbolt/pull/10), branch `release/learning-hub-integration` from main `58ea07d`. Integrated #4 `d3636ac`, #5 `8c2adcd`, #7 `907900e` and #9 `539baff`; #8 `15caf82` stays standalone. Initial integration `83554ad` passed hosted lint, unit tests, build/validation, audit and loopback smoke; browser and combined privacy gates were initially pending. The release preview is isolated and Vercel authentication is enabled for all deployments. Existing learning and Studio v1 storage keys remain; back up both separately before switching origins. Release approval and production promotion are withheld pending full QA and owner authorization. Feature freeze: only material fixes and verification; resume Session 1–2 and D01–D05. No personal study or portfolio milestone credited.

### Combined QA evidence
Candidate `ba005d4` passed [hosted quality](https://github.com/jenozu/thunderbolt/actions/runs/49987209851) (34/34 unit tests, 84 lessons, build, audit, Chromium/WebKit at 390/768/1440px, light/dark design and keyboard/touch workflows). [Privacy](https://github.com/jenozu/thunderbolt/actions/runs/49987202698): 44/44 anonymous probes authenticated by Vercel redirect, no private markers; all-deployment SSO remains enabled. [Protected preview](https://thunderbolt-learning-hub-git-release-le-de7866-jenozus-projects.vercel.app/) is branch-linked. This documentation-only follow-up does not modify app or tests; see PR #10 for exact final-head CI and deployment status. Authenticated visual review and owner approval remain required; no merge or promotion. Feature freeze and firsthand study are the next priorities.
