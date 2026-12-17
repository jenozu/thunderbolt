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
| W03 | Documentation Deep Dive | Draft PR #4, 4fd7069; partial, stacked on curriculum branch | Reference aid; finish bounded validation, retarget/reconcile before merge |
| W04 | Content Studio | Draft PR #5, 94fc4ea; 42 opportunities reported; mergeability false, hosted validation pending in PR description | Finish existing scope and integration only; use for D02–D04 |
| W05 | Ideas Lab | PR #6 merged | Capture ideas without expanding current scope |
| W06 | Word Bank | Draft PR #7, 84024cd; 81 terms reported; mergeability false, validation/source review pending in PR description | Useful learning aid; reconcile shared files and validate |
| W07 | Scope Guardian | Draft PR #8, 0205447; isolated prototype, green CI reported in PR; remaining acceptance gaps | Preserve prototype; defer native integration |
| W08 | Content publisher | feat/content-publisher, 24 commits ahead/7 behind main at audit; publisher source and tests present; no PR found | Park external posting/integration; retain local editorial scheduling; review branch dependency |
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
