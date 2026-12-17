# Project focus and workstream register

Audit: 2026-12-16; main checkpoint a111de64775377b92390ed09182d0e1de4af3d33. This is a prioritization checkpoint, not a replacement for ROADMAP.md or MASTER_CHECKLIST.md.

## North star
Earn a paid contract discussion by demonstrating firsthand Thunderbolt understanding, technical education, marketing and community communication. D01–D05 are the primary acceptance criteria. Optional innovation D06 must not block them. No public posting or outreach without permission.

## Current focus
Phase 1 / Session 1: finish product identity exercise in own words; record observations and claims. Then Session 2: install/test supported model and agent/tool workflows; investigate ACP subscription authentication without incurring API charges. Record evidence and limitations. Complete D01, then the evidence-led ACP explainer and tested guide (D02). Seek early private feedback if welcome. Continue original ten-session roadmap.

## Workstream register
| ID | Workstream | Observed repository state | Recommended disposition |
|---|---|---|---|
| W01 | Learning Hub and redesign | PRs #1/#2 merged | Use now; maintenance only |
| W02 | Complete learning library | PR #3 merged | Use core track now; optional engineering later |
| W03 | Documentation Deep Dive | Draft #4 d3636ac; pinned handoff | Included in draft release candidate; hosted QA passed at ba005d4 |
| W04 | Content Studio | Draft #5 8c2adcd; pinned handoff | Included in draft release candidate; hosted QA passed at ba005d4 |
| W05 | Ideas Lab | PR #6 merged | Capture ideas without expanding current scope |
| W06 | Word Bank | Draft #7 907900e; pinned handoff | Included in draft release candidate; hosted QA passed at ba005d4 |
| W07 | Scope Guardian | Draft #8 15caf82; standalone checkpoint | Remains isolated; no native integration |
| W08 | Content publisher | Draft #9 539baff; stacked on #5 8c2adcd | Local editorial scheduling only; included in draft release candidate; hosted QA passed at ba005d4 |
| W09 | Custom workspace, split panes, threads, cross-agent orchestration | CUSTOM_WORKSPACE_SPEC.md and INNOVATION_BACKLOG.md on main | Optional D06; defer expansion |
| W10 | Conversation export | PRODUCT_IDEAS.md, I11 | Preserve requirements; defer implementation |
| W11 | Structured conversation naming | CONVERSATION_NAMING_SPEC.md, I13, on main | Adopt manual naming now; defer native implementation |

PRs: https://github.com/jenozu/thunderbolt/pulls . PR descriptions are agent reports, not independent test verification. No merges, branch deletion or code changes authorized by this audit.

## Scope guardrails
- Recommended allocation: 80% owner time to firsthand learning and D01–D05, 20% to tooling and innovation.
- Finish or safely checkpoint already active agents; no new feature workstreams unless they directly unblock a current deliverable or owner explicitly approves scope expansion.
- Capture new ideas in Ideas Lab; record benefit, evidence, dependencies and target phase. Default to deferred rather than interrupting study.
- One integration owner reconciles shared app files, reviews diffs, runs full regression and privacy checks, verifies hosted CI and protected preview before any merge. Suggested order: Deep Dive, Content Studio, Word Bank, subject to readiness and dependencies. Scope Guardian remains isolated. Publisher must not enable external posting without explicit approval.
- Keep the original checklist authoritative for educational completion; software commits do not count as owner learning or portfolio completion.
- Use phase/task conversation titles and stable references per CONVERSATION_NAMING_SPEC.md.
- After D02, seek feedback before investing substantially more unpaid effort; after D01–D05, prepare private presentation and stop speculative production pending feedback.

## Audit limitations
Repository PR metadata, recent commits, branch list, publisher comparison and status/checklist reviewed. Not a full code, deployment, security or CI audit; not an exhaustive retrieval of every historical chat. Active branches may change after this checkpoint. No educational completion inferred. Priorities are recommended governance decisions, not cancellation of existing assignments.

## Release integration — 2026-12-17
Release branch `release/learning-hub-integration` from main `58ea07d`. Reconcile #4 → #5 → #7 → #9; exclude #8. Feature freeze: defect remediation and verification only. Combined CI, mobile/browser/accessibility, backup and protected preview are gates before any owner-authorized merge. No D01–D05 completion inferred; personal learning remains the next priority.

Verification: integrated candidate `ba005d4` passed 34/34 unit tests, Chromium/WebKit at 390/768/1440px, both themes, build, audit and 44 anonymous privacy probes (quality run 49987209851; privacy run 49987202698). [PR #10](https://github.com/jenozu/thunderbolt/pull/10) is the authoritative release handoff; remain draft until authenticated review and owner approval. Scope Guardian remains isolated. No learning milestones credited.
