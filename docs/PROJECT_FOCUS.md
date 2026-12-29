# Project focus and workstream register

> **Current owner directive — 2026-12-20:** Owner-led roadmap learning and implementation is the primary strategy. This supersedes conflicting autonomous implementation, marketing-first and Master Harness priorities below; historical material is retained. See [Owner-led curriculum](OWNER_LED_ROADMAP_CURRICULUM.md). AI mentors must not generate complete feature implementations without explicit owner authorization. Preserve Learning Hub and existing release; no production changes or external publication without approval.


Updated 2026-12-17 following owner-approved production release PR #10. This register supplements ROADMAP.md and MASTER_CHECKLIST.md. **Feature freeze is active, with one exception: the W12 Roadmap section.**

## North star
Earn a paid contract discussion by demonstrating evidence-backed product research, practical prototypes and technical education aligned with Thunderbolt's official roadmap. W12 is the flagship; D01–D05 support this direction rather than driving standalone marketing work. No public posting or outreach without permission.

## Product Learning (PL)
Lesson quality work is tracked in the [Product Learning checklist](product-learning/MASTER-CHECKLIST.md). New [educational standards](product-learning/README.md) are in the repository, provisional pending owner approval. Documentation only: the feature freeze still applies, and lesson interactions need the owner's explicit exception.

## Current focus
Consolidate W12 and the H0/ACP research, verify the combined release, then deliver bounded roadmap-aligned prototypes with execution evidence. Continue firsthand learning and education as supporting activities.

## Workstream register
| ID | Workstream | Observed repository state | Disposition |
|---|---|---|---|
| W01 | Learning Hub and redesign | PRs #1/#2 merged | Use now; maintenance only |
| W02 | Complete learning library | PR #3 merged | Use core track now; optional engineering later |
| W03 | Documentation Deep Dive | #4 d3636ac incorporated via merged #10 | Released; maintenance only |
| W04 | Content Studio | #5 8c2adcd incorporated via merged #10 | Released; maintenance only |
| W05 | Ideas Lab | PR #6 merged | Capture ideas without expanding current scope |
| W06 | Word Bank | #7 907900e incorporated via merged #10 | Released; maintenance only |
| W07 | Scope Guardian | Closed unmerged #8 15caf82; standalone checkpoint | Remains isolated; no native integration |
| W08 | Content publisher | #9 539baff incorporated via merged #10; superseded PR closed | Released local editorial scheduling; no external posting |
| W09 | Custom workspace, split panes, threads, cross-agent orchestration | CUSTOM_WORKSPACE_SPEC.md and INNOVATION_BACKLOG.md on main | Optional D06; defer expansion |
| W10 | Conversation export | PRODUCT_IDEAS.md, I11 | Preserve requirements; defer implementation |
| W11 | Structured conversation naming | CONVERSATION_NAMING_SPEC.md, I13, on main | Adopt manual naming now; defer native implementation |
| W12 | Roadmap & Product Innovation | R0 on `feat/roadmap-workspace` | Active; bounded to the Roadmap section and its research |

PR history: https://github.com/jenozu/thunderbolt/pulls . PRs #4, #5 and #7 were marked merged through #10; #9 was closed as superseded after verifying ancestry. Original branches and commit history retained. #8 is closed unmerged and preserved.

## Scope guardrails
- Prioritize roadmap-aligned deliverables and firsthand validation; defer standalone marketing and unrelated tooling.
- Feature freeze: no new app features, scope expansion or innovation implementation. Only material defect/security fixes, necessary verification and documentation maintenance are allowed. Explicit owner approval is required to reopen feature development.
- Capture new ideas in Ideas Lab; record benefit, evidence, dependencies and target phase. Default to deferred rather than interrupting study.
- One integration owner reconciles shared app files, reviews diffs, runs full regression and privacy checks, verifies hosted CI and protected preview before any merge. Suggested order: Deep Dive, Content Studio, Word Bank, subject to readiness and dependencies. Scope Guardian remains isolated. Publisher must not enable external posting without explicit approval.
- Keep the original checklist authoritative for educational completion; software commits do not count as owner learning or portfolio completion.
- Use phase/task conversation titles and stable references per CONVERSATION_NAMING_SPEC.md.
- After D02, seek feedback before investing substantially more unpaid effort; after D01–D05, prepare private presentation and stop speculative production pending feedback.

## Audit limitations
Repository PR metadata, recent commits, branch list, publisher comparison and status/checklist reviewed. Not a full code, deployment, security or CI audit; not an exhaustive retrieval of every historical chat. Active branches may change after this checkpoint. No educational completion inferred. Priorities are recommended governance decisions, not cancellation of existing assignments.

## Release integration — 2026-12-17
Release branch `release/learning-hub-integration` from main `58ea07d`. Reconcile #4 → #5 → #7 → #9; exclude #8. Feature freeze: defect remediation and verification only. Combined CI, mobile/browser/accessibility, backup and protected preview are gates before any owner-authorized merge. No D01–D05 completion inferred; personal learning remains the next priority.

Verification: integrated candidate `ba005d4` passed 34/34 unit tests, Chromium/WebKit at 390/768/1440px, both themes, build, audit and 44 anonymous privacy probes (quality run 49987209851; privacy run 49987202698). [PR #10](https://github.com/jenozu/thunderbolt/pull/10) is the authoritative release handoff; owner approved and merged to main on 2026-12-17. Scope Guardian remains isolated. No learning milestones credited.

## Official feature freeze — 2026-12-17
Owner approved release PR #10 at 566e8e7. History-preserving merge `98baf09555742810574762bdf3713e43c6da4eb0` deployed to [protected production Learning Hub](https://thunderbolt-learning-hub.vercel.app/). Exact candidate quality and privacy checks passed before merge. Post-merge [quality](https://github.com/jenozu/thunderbolt/actions/runs/49992570218) and [privacy](https://github.com/jenozu/thunderbolt/actions/runs/49992570274) are the authoritative production checks. No new features, integrations, external publishing or native Scope Guardian work; record ideas for later without implementing them. Resume Phase 1 Session 1–2, D01 and D02, then the remaining original portfolio deliverables. No educational milestones credited by this release.
