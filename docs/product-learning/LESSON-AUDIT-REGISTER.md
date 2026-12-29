# PL.00.01 — Lesson audit register

Audit baseline: `f79f1e1095a0cea06da16cc4038e4b983a481662` (main). Audit date: 2026-12-28, America/Toronto. Branch: `docs/pl-00-01-curriculum-audit`.

This register tracks reviewer inspection, **not owner learning completion**. IDs come from session manifests plus the lesson headings parsed by `learning-app/build.mjs`. Numeric labels alone are ambiguous (core and documentation both use 1.1, 2.1, etc.).

## Scope and resume point

84 discovered lessons / 34 modules. 80 lessons in scope; four proposed-feature lessons excluded. Core Sessions 1–10 are retained for a complete inventory of the original course, with portfolio-only material judged against the requested product-learning goal. Documentation Deep Dive is `learning/track-c`, unrelated to the roadmap research also historically called Track C. Optional Track B modules 01/02/05 supply existing architecture, runtime and shared vocabulary; modules 03/04 concern proposed features and are excluded. `research/thunderbolt-roadmap/`, owner-led roadmap curriculum, Master Harness and implementation work are excluded.

**Final reviewer checkpoint:** 80/80 in-scope lesson texts and shared exercises inspected and scored; 4/4 excluded lessons inventoried without individual review. Dispositions: 23 minor improvements, 49 substantial revisions, 8 complete rewrites. No pending in-scope lesson reading. Open verification is separately listed as V01–V14 in the [audit report](PL.00.01-CURRICULUM-AUDIT.md#outstanding-verification).

Resume instruction: PL.00.01 is complete for owner review; stop. Do not rewrite, redesign, deploy, merge, change IDs/progress, or begin the next checkpoint. For future authorized work, read STATUS, this register, the relevant full-ID assessment and its V-items. Review the exact baseline diff before reusing a score if lessons have changed.

| Full stable lesson ID | Title | Module / sequence | Inspection | Disposition |
|---|---|---|---|---|
| `session-01/module-01/lesson-1.1` | What is Thunderbolt? | 1.1.1 — Product identity | Reviewed — full text + shared exercise | Substantial revision |
| `session-01/module-01/lesson-1.2` | Three pillars | 1.1.2 — Product identity | Reviewed — full text + shared exercise | Complete rewrite |
| `session-01/module-01/lesson-1.3` | Features versus benefits | 1.1.3 — Product identity | Reviewed — full text + shared exercise | Substantial revision |
| `session-01/module-02/lesson-1.4` | Follow the request through the stack | 1.2.1 — Product ecosystem | Reviewed — full text + shared exercise | Minor improvements |
| `session-01/module-03/lesson-1.5` | MCP: access to external capabilities | 1.3.1 — Core technologies: MCP, ACP, agents, skills | Reviewed — full text + shared exercise | Minor improvements |
| `session-01/module-03/lesson-1.6` | ACP, agents and skills | 1.3.2 — Core technologies: MCP, ACP, agents, skills | Reviewed — full text + shared exercise | Minor improvements |
| `session-01/module-04/lesson-1.7` | Where information travels | 1.4.1 — Privacy and independence | Reviewed — full text + shared exercise | Minor improvements |
| `session-01/module-05/lesson-1.8` | Translate a feature into a measurable outcome | 1.5.1 — Business value | Reviewed — full text + shared exercise | Minor improvements |
| `session-01/module-06/lesson-1.9` | Separate current functionality from plans | 1.6.1 — Product direction and reflection | Reviewed — full text + shared exercise | Minor improvements |
| `session-02/module-01/lesson-2.1` | Prepare a reproducible test environment | 2.1.1 — Setup and model routes | Reviewed — full text + shared exercise | Complete rewrite |
| `session-02/module-01/lesson-2.2` | Connect a supported model and establish a baseline | 2.1.2 — Setup and model routes | Reviewed — full text + shared exercise | Substantial revision |
| `session-02/module-02/lesson-2.3` | Test one documented connection safely | 2.2.1 — Integrations and evidence | Reviewed — full text + shared exercise | Substantial revision |
| `session-02/module-02/lesson-2.4` | Investigate external-agent authentication and preserve evidence | 2.2.2 — Integrations and evidence | Reviewed — full text + shared exercise | Substantial revision |
| `session-03/module-01/lesson-3.1` | Find a problem worth solving | 3.1.1 — Audience research | Reviewed — full text + shared exercise | Minor improvements |
| `session-03/module-01/lesson-3.2` | Choose an audience and evaluate alternatives | 3.1.2 — Audience research | Reviewed — full text + shared exercise | Substantial revision |
| `session-03/module-02/lesson-3.3` | Build a defensible positioning statement | 3.2.1 — D01 positioning brief | Reviewed — full text + shared exercise | Substantial revision |
| `session-03/module-02/lesson-3.4` | Prepare and review D01 | 3.2.2 — D01 positioning brief | Reviewed — full text + shared exercise | Substantial revision |
| `session-04/module-01/lesson-4.1` | Write for the reader's mental model | 4.1.1 — Explain complex technology | Reviewed — full text + shared exercise | Minor improvements |
| `session-04/module-01/lesson-4.2` | Make technical claims auditable | 4.1.2 — Explain complex technology | Reviewed — full text + shared exercise | Minor improvements |
| `session-04/module-02/lesson-4.3` | Choose A01 only if the evidence supports it | 4.2.1 — Draft and review the flagship article | Reviewed — full text + shared exercise | Substantial revision |
| `session-04/module-02/lesson-4.4` | Produce your own 700–1,000-word draft | 4.2.2 — Draft and review the flagship article | Reviewed — full text + shared exercise | Substantial revision |
| `session-05/module-01/lesson-5.1` | Start from an observable outcome | 5.1.1 — Design reproducible instructions | Reviewed — full text + shared exercise | Minor improvements |
| `session-05/module-01/lesson-5.2` | Troubleshoot with a decision path | 5.1.2 — Design reproducible instructions | Reviewed — full text + shared exercise | Substantial revision |
| `session-05/module-02/lesson-5.3` | Perform a clean-run review | 5.2.1 — Verify and package D02 | Reviewed — full text + shared exercise | Minor improvements |
| `session-05/module-02/lesson-5.4` | D02 acceptance and maintenance | 5.2.2 — Verify and package D02 | Reviewed — full text + shared exercise | Substantial revision |
| `session-06/module-01/lesson-6.1` | Move from feature to benefit to proof | 6.1.1 — Messaging and value | Reviewed — full text + shared exercise | Minor improvements |
| `session-06/module-01/lesson-6.2` | Write a headline, subheadline and CTA | 6.1.2 — Messaging and value | Reviewed — full text + shared exercise | Minor improvements |
| `session-06/module-02/lesson-6.3` | Plan a graphic and carousel | 6.2.1 — Visual campaign and D03 | Reviewed — full text + shared exercise | Substantial revision |
| `session-06/module-02/lesson-6.4` | Review D03 with a proof checklist | 6.2.2 — Visual campaign and D03 | Reviewed — full text + shared exercise | Substantial revision |
| `session-07/module-01/lesson-7.1` | Choose a platform by audience behavior | 7.1.1 — Audience-specific educational content | Reviewed — full text + shared exercise | Substantial revision |
| `session-07/module-01/lesson-7.2` | Draft a content calendar and responsible replies | 7.1.2 — Audience-specific educational content | Reviewed — full text + shared exercise | Minor improvements |
| `session-07/module-02/lesson-7.3` | Define meaningful metrics | 7.2.1 — Measurement and D04 | Reviewed — full text + shared exercise | Minor improvements |
| `session-07/module-02/lesson-7.4` | Prepare D04 | 7.2.2 — Measurement and D04 | Reviewed — full text + shared exercise | Substantial revision |
| `session-08/module-01/lesson-8.1` | Map a business task before selecting technology | 8.1.1 — Workflow discovery and decomposition | Reviewed — full text + shared exercise | Minor improvements |
| `session-08/module-01/lesson-8.2` | Establish a fair baseline and repeatable experiment | 8.1.2 — Workflow discovery and decomposition | Reviewed — full text + shared exercise | Minor improvements |
| `session-08/module-02/lesson-8.3` | Design a two-to-four-minute demonstration | 8.2.1 — Demonstration storytelling and D05 | Reviewed — full text + shared exercise | Minor improvements |
| `session-08/module-02/lesson-8.4` | Prepare D05 and evidence package | 8.2.2 — Demonstration storytelling and D05 | Reviewed — full text + shared exercise | Substantial revision |
| `session-09/module-01/lesson-9.1` | Show your contribution, not just the artifact | 9.1.1 — Evidence-backed case studies | Reviewed — full text + shared exercise | Minor improvements |
| `session-09/module-01/lesson-9.2` | Plan a private portfolio experience | 9.1.2 — Evidence-backed case studies | Reviewed — full text + shared exercise | Substantial revision |
| `session-09/module-02/lesson-9.3` | Create a credible 30/60/90-day plan | 9.2.1 — Contribution plan and self-assessment | Reviewed — full text + shared exercise | Substantial revision |
| `session-09/module-02/lesson-9.4` | Review the portfolio as a reviewer would | 9.2.2 — Contribution plan and self-assessment | Reviewed — full text + shared exercise | Substantial revision |
| `session-10/module-01/lesson-10.1` | Structure a five-minute presentation | 10.1.1 — Presentation and professional discussion | Reviewed — full text + shared exercise | Minor improvements |
| `session-10/module-01/lesson-10.2` | Discuss potential professional responsibilities | 10.1.2 — Presentation and professional discussion | Reviewed — full text + shared exercise | Substantial revision |
| `session-10/module-02/lesson-10.3` | Integrate technical and business reasoning | 10.2.1 — Cumulative knowledge assessment | Reviewed — full text + shared exercise | Minor improvements |
| `session-10/module-02/lesson-10.4` | Review, remediate and prepare the handoff | 10.2.2 — Cumulative knowledge assessment | Reviewed — full text + shared exercise | Minor improvements |
| `track-b/module-01/lesson-11.1` | Read an open-source project responsibly | 11.1.1 — Source, licensing and architecture | Reviewed — full text + shared exercise | Substantial revision |
| `track-b/module-01/lesson-11.2` | Understand documented application boundaries | 11.1.2 — Source, licensing and architecture | Reviewed — full text + shared exercise | Substantial revision |
| `track-b/module-02/lesson-11.3` | Trace a chat turn and state ownership | 11.2.1 — Conversation runtime and context | Reviewed — full text + shared exercise | Substantial revision |
| `track-b/module-02/lesson-11.4` | Compare provider abstractions, agents and tool lifecycles | 11.2.2 — Conversation runtime and context | Reviewed — full text + shared exercise | Substantial revision |
| `track-b/module-03/lesson-11.5` | Translate workflow friction into a scoped requirement | 11.3.1 — Product requirements and split-screen prototype | Excluded — proposed feature | Not scored |
| `track-b/module-03/lesson-11.6` | Prototype the proposed split-pane experience | 11.3.2 — Product requirements and split-screen prototype | Excluded — proposed feature | Not scored |
| `track-b/module-04/lesson-11.7` | Design explicit parent-child context boundaries | 11.4.1 — Threading, validation and contribution | Excluded — proposed feature | Not scored |
| `track-b/module-04/lesson-11.8` | Test a fork and write optional D06 | 11.4.2 — Threading, validation and contribution | Excluded — proposed feature | Not scored |
| `track-b/module-05/lesson-11.9` | Technical vocabulary and curated references | 11.5.1 — Reference library and glossary | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-01/lesson-1.1` | What is Thunderbolt? | 12.1.1 — Start Here | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-01/lesson-1.2` | Cost, offline behavior and data boundaries | 12.1.2 — Start Here | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-01/lesson-1.3` | Diagnose the boundary before changing settings | 12.1.3 — Start Here | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-02/lesson-2.1` | Navigate the workspace by responsibility | 12.2.1 — Using Thunderbolt | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-02/lesson-2.2` | Chat context, attachments and model switching | 12.2.2 — Using Thunderbolt | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-02/lesson-2.3` | Project instructions and cross-chat context | 12.2.3 — Using Thunderbolt | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-02/lesson-2.4` | Saved memory versus conversation retrieval | 12.2.4 — Using Thunderbolt | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-02/lesson-2.5` | Reusable instructions and skill discovery | 12.2.5 — Using Thunderbolt | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-02/lesson-2.6` | MCP tools versus ACP agents | 12.2.6 — Using Thunderbolt | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-02/lesson-2.7` | Local indexing and command discovery | 12.2.7 — Using Thunderbolt | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-02/lesson-2.8` | Speech-to-text, inference and text-to-speech | 12.2.8 — Using Thunderbolt | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-02/lesson-2.9` | Device-first storage and synchronization | 12.2.9 — Using Thunderbolt | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-02/lesson-2.10` | Embedded browser is a distinct trust boundary | 12.2.10 — Using Thunderbolt | Reviewed — full text + shared exercise | Minor improvements |
| `track-c/module-02/lesson-2.11` | Model, agent, skill and preference customization | 12.2.11 — Using Thunderbolt | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-03/lesson-3.1` | Choose a deployment topology | 12.3.1 — Deploy | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-03/lesson-3.2` | Infrastructure requirements and failure domains | 12.3.2 — Deploy | Reviewed — full text + shared exercise | Complete rewrite |
| `track-c/module-03/lesson-3.3` | Single-host services and safe evaluation | 12.3.3 — Deploy | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-03/lesson-3.4` | Helm, ingress, replicas and persistent state | 12.3.4 — Deploy | Reviewed — full text + shared exercise | Complete rewrite |
| `track-c/module-03/lesson-3.5` | Infrastructure as code and cloud responsibility | 12.3.5 — Deploy | Reviewed — full text + shared exercise | Complete rewrite |
| `track-c/module-03/lesson-3.6` | Anonymous hosted agent and isolation | 12.3.6 — Deploy | Reviewed — full text + shared exercise | Complete rewrite |
| `track-c/module-03/lesson-3.7` | Version pinning, migrations and rollback | 12.3.7 — Deploy | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-03/lesson-3.8` | Recovery scope and encrypted state | 12.3.8 — Deploy | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-03/lesson-3.9` | Liveness, readiness and dependency probes | 12.3.9 — Deploy | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-04/lesson-4.1` | Runtime settings, build settings and administrative boundaries | 12.4.1 — Configure | Reviewed — full text + shared exercise | Complete rewrite |
| `track-c/module-04/lesson-4.2` | OIDC, SAML and sign-in sessions | 12.4.2 — Configure | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-04/lesson-4.3` | Provisioning and stable identity matching | 12.4.3 — Configure | Reviewed — full text + shared exercise | Complete rewrite |
| `track-c/module-04/lesson-4.4` | Inference routes and billing boundaries | 12.4.4 — Configure | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-05/lesson-5.1` | Enrollment, organization access and anonymous sessions | 12.5.1 — Administer | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-05/lesson-5.2` | Device trust, revocation and recovery | 12.5.2 — Administer | Reviewed — full text + shared exercise | Substantial revision |
| `track-c/module-05/lesson-5.3` | Encryption and trust boundaries | 12.5.3 — Administer | Reviewed — full text + shared exercise | Substantial revision |

## Module inspection ledger

Each row means all in-scope lesson bodies, shared exercise and relevant discussion were inspected. This is not a claim that every external source or linked upstream implementation was verified.

| Collection / module | Reviewed lessons | Excluded lessons | Review status |
|---|---:|---:|---|
| `session-01/module-01` — Product identity | 3 | 0 | Complete |
| `session-01/module-02` — Product ecosystem | 1 | 0 | Complete |
| `session-01/module-03` — Core technologies: MCP, ACP, agents, skills | 2 | 0 | Complete |
| `session-01/module-04` — Privacy and independence | 1 | 0 | Complete |
| `session-01/module-05` — Business value | 1 | 0 | Complete |
| `session-01/module-06` — Product direction and reflection | 1 | 0 | Complete |
| `session-02/module-01` — Setup and model routes | 2 | 0 | Complete |
| `session-02/module-02` — Integrations and evidence | 2 | 0 | Complete |
| `session-03/module-01` — Audience research | 2 | 0 | Complete |
| `session-03/module-02` — D01 positioning brief | 2 | 0 | Complete |
| `session-04/module-01` — Explain complex technology | 2 | 0 | Complete |
| `session-04/module-02` — Draft and review the flagship article | 2 | 0 | Complete |
| `session-05/module-01` — Design reproducible instructions | 2 | 0 | Complete |
| `session-05/module-02` — Verify and package D02 | 2 | 0 | Complete |
| `session-06/module-01` — Messaging and value | 2 | 0 | Complete |
| `session-06/module-02` — Visual campaign and D03 | 2 | 0 | Complete |
| `session-07/module-01` — Audience-specific educational content | 2 | 0 | Complete |
| `session-07/module-02` — Measurement and D04 | 2 | 0 | Complete |
| `session-08/module-01` — Workflow discovery and decomposition | 2 | 0 | Complete |
| `session-08/module-02` — Demonstration storytelling and D05 | 2 | 0 | Complete |
| `session-09/module-01` — Evidence-backed case studies | 2 | 0 | Complete |
| `session-09/module-02` — Contribution plan and self-assessment | 2 | 0 | Complete |
| `session-10/module-01` — Presentation and professional discussion | 2 | 0 | Complete |
| `session-10/module-02` — Cumulative knowledge assessment | 2 | 0 | Complete |
| `track-b/module-01` — Source, licensing and architecture | 2 | 0 | Complete |
| `track-b/module-02` — Conversation runtime and context | 2 | 0 | Complete |
| `track-b/module-03` — Product requirements and split-screen prototype | 0 | 2 | Excluded — manifest inventory only |
| `track-b/module-04` — Threading, validation and contribution | 0 | 2 | Excluded — manifest inventory only |
| `track-b/module-05` — Reference library and glossary | 1 | 0 | Complete |
| `track-c/module-01` — Start Here | 3 | 0 | Complete |
| `track-c/module-02` — Using Thunderbolt | 11 | 0 | Complete |
| `track-c/module-03` — Deploy | 9 | 0 | Complete |
| `track-c/module-04` — Configure | 4 | 0 | Complete |
| `track-c/module-05` — Administer | 3 | 0 | Complete |

## Separate verification status

- Lesson inspection and numerical assessments: complete (80).
- Proposed-feature lessons individually audited: none (four deliberately excluded).
- Canonical glossary: read in full; Word Bank metadata inventoried and 13 entries sampled; full 81-term accuracy review outstanding (V08).
- Selected public primary references reopened: 16; all other source/release-specific claims remain bounded by the audit’s verification table.
- Production page: anonymous SSO redirect observed; authenticated rendering not reviewed.
- Personal product execution, installation, provider/agent billing, tool calls, sync/recovery, migration, account lifecycle and reader tests: not performed.
- Owner study progress and D01–D05 acceptance: unchanged.
