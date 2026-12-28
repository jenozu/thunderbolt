# Curriculum lesson mapping — PL.00.02

Status: **Provisional; subject to PL.00.01 audit reconciliation.** Baseline `f79f1e1095a0cea06da16cc4038e4b983a481662`; 2026-12-28.
PL.00.03 coordinator disposition: qualified placements are retained as a study crosswalk, not endorsements of current lesson quality. See [reconciliation](PL.00.03-RECONCILIATION.md) for priority, correction and W03.01 overlap; the baseline titles below remain historical.

## Identity and mapping rules

The existing parser derives `lesson-X.Y` from Markdown headings. The same short numbers occur in core and Track C, and `module-01` is repeated across sessions. Therefore every row uses **session/track + module + lesson** as a qualified reference. These strings describe existing IDs; they do not introduce new IDs, aliases or state migrations. Each row links the existing module file; the heading number selects the exact lesson within it.

P01–P09 refer to the [proposed module plan](PL.00.02-CURRICULUM-PLAN.md); prerequisites and blocked-lab handling are in the [dependency map](CURRICULUM-DEPENDENCY-MAP.md). Multiple destinations mean staged reuse, not repeated mandatory completion. “Reuse” means a content/structure candidate, not an accuracy endorsement. “Selective” borrows the stated concept without changing the source lesson's deliverable criteria. “Deferred” preserves the lesson for its original purpose; it does not delete, cancel or mark it complete. A01–A06 are outstanding audit decisions in the plan.

This is an exhaustive placement crosswalk, not lesson quality scoring. It covers 45 original core lessons, 30 Track C lessons and nine optional Track B reference/engineering lessons. Exercises remain attached to their existing module files and are reused only as appropriate to the proposed outcome; no exercise IDs or answers change.

## Original Product Learning / core (45 lessons)

| Existing qualified ID | Existing lesson / source file | Proposed destination | Reuse or deferral rationale | Audit dependency |
|---|---|---|---|---|
| `session-01/module-01/lesson-1.1` | [What is Thunderbolt?](../../learning/session-01/01-product-identity.md) | P01 | Reuse introduction: Identity before setup | A02 |
| `session-01/module-01/lesson-1.2` | [Three pillars](../../learning/session-01/01-product-identity.md) | P01 | Reuse framing: Relate pillars to conditions | A02 |
| `session-01/module-01/lesson-1.3` | [Features versus benefits](../../learning/session-01/01-product-identity.md) | P01; P08 | Reuse / revisit: Distinguish feature and benefit; verify later | A02 |
| `session-01/module-02/lesson-1.4` | [Follow the request through the stack](../../learning/session-01/02-product-ecosystem.md) | P01; P06 | Reuse / deepen: Roles first, component trace later | A01/A04 |
| `session-01/module-03/lesson-1.5` | [MCP: access to external capabilities](../../learning/session-01/03-core-technologies.md) | P04 | Reuse after P03: Tool capability after basic product use | A01/A04 |
| `session-01/module-03/lesson-1.6` | [ACP, agents and skills](../../learning/session-01/03-core-technologies.md) | P04 | Reuse comparison: ACP and skill boundaries; no subscription entitlement | A04 |
| `session-01/module-04/lesson-1.7` | [Where information travels](../../learning/session-01/04-privacy-independence.md) | P01; P05 | Split study use: Minimum preflight first; full lifecycle later | A02/A04 |
| `session-01/module-05/lesson-1.8` | [Translate a feature into a measurable outcome](../../learning/session-01/05-business-value.md) | P08 | Reuse practice: Baseline and verification before benefit claims | A05 |
| `session-01/module-06/lesson-1.9` | [Separate current functionality from plans](../../learning/session-01/06-product-direction.md) | P01; P09 | Reuse evidence method: Current/planned distinction; no roadmap development | A03 |
| `session-02/module-01/lesson-2.1` | [Prepare a reproducible test environment](../../learning/session-02/01-setup-and-model-routes.md) | P02 | Reuse lab scaffold: Environment passport and failure layers | A05 |
| `session-02/module-01/lesson-2.2` | [Connect a supported model and establish a baseline](../../learning/session-02/01-setup-and-model-routes.md) | P02 | Reuse lab scaffold: Known first inference result and cost check | A04/A05 |
| `session-02/module-02/lesson-2.3` | [Test one documented connection safely](../../learning/session-02/02-integrations-and-evidence.md) | P04; P08 | Reuse conditional lab: Read-only tool then workflow application | A04/A05 |
| `session-02/module-02/lesson-2.4` | [Investigate external-agent authentication and preserve evidence](../../learning/session-02/02-integrations-and-evidence.md) | P04 | Reuse evidence; conditional research: Keep authentication/billing inquiry bounded; not required for first chat | A04 |
| `session-03/module-01/lesson-3.1` | [Find a problem worth solving](../../learning/session-03/01-audience-research.md) | P09 | Selective reuse: User/admin distinction supports explanation; broad audience research deferred | A06 |
| `session-03/module-01/lesson-3.2` | [Choose an audience and evaluate alternatives](../../learning/session-03/01-audience-research.md) | P09 | Selective reuse: Explain fit and alternatives; market investigation deferred | A06 |
| `session-03/module-02/lesson-3.3` | [Build a defensible positioning statement](../../learning/session-03/02-d01-positioning-brief.md) | P09 | Selective reuse: Evidence-qualified explanation; D01 wording deferred | A06 |
| `session-03/module-02/lesson-3.4` | [Prepare and review D01](../../learning/session-03/02-d01-positioning-brief.md) | Deferred portfolio | Preserve: D01 preparation is not a product readiness gate | A06 |
| `session-04/module-01/lesson-4.1` | [Write for the reader's mental model](../../learning/session-04/01-explain-complex-technology.md) | P09 | Reuse communication method: Teach-back with concrete example and metaphor limits | A02/A06 |
| `session-04/module-01/lesson-4.2` | [Make technical claims auditable](../../learning/session-04/01-explain-complex-technology.md) | P01; P09 | Reuse evidence method: Claims and sources early; explanation review later | A02 |
| `session-04/module-02/lesson-4.3` | [Choose A01 only if the evidence supports it](../../learning/session-04/02-draft-and-review-the-flagship-article.md) | Deferred article | Preserve: A01 investigation/article selection does not gate product study | A06 |
| `session-04/module-02/lesson-4.4` | [Produce your own 700–1,000-word draft](../../learning/session-04/02-draft-and-review-the-flagship-article.md) | Deferred article | Preserve: No full article or word-count target in this plan | A06 |
| `session-05/module-01/lesson-5.1` | [Start from an observable outcome](../../learning/session-05/01-design-reproducible-instructions.md) | P08; P09 | Reuse instructions method: Observable task and prerequisites before walkthrough | A05 |
| `session-05/module-01/lesson-5.2` | [Troubleshoot with a decision path](../../learning/session-05/01-design-reproducible-instructions.md) | P02; P08; P09 | Reuse troubleshooting method: Use at first failure and later transfer; avoid repeated prose | A02/A05 |
| `session-05/module-02/lesson-5.3` | [Perform a clean-run review](../../learning/session-05/02-verify-and-package-d02.md) | P08; P09 | Reuse clean-run method: Repeat verified steps; record differences | A05 |
| `session-05/module-02/lesson-5.4` | [D02 acceptance and maintenance](../../learning/session-05/02-verify-and-package-d02.md) | Deferred deliverable | Preserve: D02 acceptance remains independent | A06 |
| `session-06/module-01/lesson-6.1` | [Move from feature to benefit to proof](../../learning/session-06/01-messaging-and-value.md) | Deferred campaign | Preserve; reference only: P08 already uses feature/benefit evidence; no campaign gate | A02/A06 |
| `session-06/module-01/lesson-6.2` | [Write a headline, subheadline and CTA](../../learning/session-06/01-messaging-and-value.md) | Deferred campaign | Preserve: Headline and CTA work follows product learning | A06 |
| `session-06/module-02/lesson-6.3` | [Plan a graphic and carousel](../../learning/session-06/02-visual-campaign-and-d03.md) | Deferred campaign | Preserve: Graphic/carousel production outside checkpoint | A06 |
| `session-06/module-02/lesson-6.4` | [Review D03 with a proof checklist](../../learning/session-06/02-visual-campaign-and-d03.md) | Deferred campaign | Preserve: D03 review outside product learning gates | A06 |
| `session-07/module-01/lesson-7.1` | [Choose a platform by audience behavior](../../learning/session-07/01-audience-specific-educational-content.md) | Deferred community | Preserve: Platform audience strategy outside checkpoint | A06 |
| `session-07/module-01/lesson-7.2` | [Draft a content calendar and responsible replies](../../learning/session-07/01-audience-specific-educational-content.md) | Deferred community | Preserve: No posting calendar or outreach | A06 |
| `session-07/module-02/lesson-7.3` | [Define meaningful metrics](../../learning/session-07/02-measurement-and-d04.md) | Deferred community | Preserve: Campaign metrics not a product capability prerequisite | A06 |
| `session-07/module-02/lesson-7.4` | [Prepare D04](../../learning/session-07/02-measurement-and-d04.md) | Deferred community | Preserve: D04 preparation stays separate | A06 |
| `session-08/module-01/lesson-8.1` | [Map a business task before selecting technology](../../learning/session-08/01-workflow-discovery-and-decomposition.md) | P08 | Reuse earlier in study: Decompose task before selecting capability | A05/A06 |
| `session-08/module-01/lesson-8.2` | [Establish a fair baseline and repeatable experiment](../../learning/session-08/01-workflow-discovery-and-decomposition.md) | P08 | Reuse capstone fixture: Known arithmetic and repeated experiment | A05 |
| `session-08/module-02/lesson-8.3` | [Design a two-to-four-minute demonstration](../../learning/session-08/02-demonstration-storytelling-and-d05.md) | P09 | Reuse walkthrough structure: Private annotated explanation; recording optional | A06 |
| `session-08/module-02/lesson-8.4` | [Prepare D05 and evidence package](../../learning/session-08/02-demonstration-storytelling-and-d05.md) | P08; deferred D05 | Selective reuse: Evidence package helps capstone; D05 acceptance separate | A05/A06 |
| `session-09/module-01/lesson-9.1` | [Show your contribution, not just the artifact](../../learning/session-09/01-evidence-backed-case-studies.md) | Deferred portfolio | Preserve: Contribution case study follows actual learning | A06 |
| `session-09/module-01/lesson-9.2` | [Plan a private portfolio experience](../../learning/session-09/01-evidence-backed-case-studies.md) | Deferred portfolio | Preserve: No portfolio site changes or publication | A06 |
| `session-09/module-02/lesson-9.3` | [Create a credible 30/60/90-day plan](../../learning/session-09/02-contribution-plan-and-self-assessment.md) | Deferred professional plan | Preserve: 30/60/90 plan not a product prerequisite | A06 |
| `session-09/module-02/lesson-9.4` | [Review the portfolio as a reviewer would](../../learning/session-09/02-contribution-plan-and-self-assessment.md) | Deferred portfolio | Preserve: Existing portfolio rubric not substituted for concept gates | A06 |
| `session-10/module-01/lesson-10.1` | [Structure a five-minute presentation](../../learning/session-10/01-presentation-and-professional-discussion.md) | Deferred presentation | Preserve: Hiring pitch distinct from product teach-back | A06 |
| `session-10/module-01/lesson-10.2` | [Discuss potential professional responsibilities](../../learning/session-10/01-presentation-and-professional-discussion.md) | Deferred professional discussion | Preserve: Contract responsibilities outside checkpoint | A06 |
| `session-10/module-02/lesson-10.3` | [Integrate technical and business reasoning](../../learning/session-10/02-cumulative-knowledge-assessment.md) | P09 | Reuse product transfer portion: Campaign/portfolio outputs not required for this product gate | A05/A06 |
| `session-10/module-02/lesson-10.4` | [Review, remediate and prepare the handoff](../../learning/session-10/02-cumulative-knowledge-assessment.md) | P09 | Reuse remediation method: Existing final portfolio gate remains separate | A06 |

## Documentation Deep Dive / Track C (30 lessons)

| Existing qualified ID | Existing lesson / source file | Proposed destination | Reuse or deferral rationale | Audit dependency |
|---|---|---|---|---|
| `track-c/module-01/lesson-1.1` | [What is Thunderbolt?](../../learning/track-c/01-start.md) | P01 | Reference / compare: Avoid second full identity introduction | A02 |
| `track-c/module-01/lesson-1.2` | [Cost, offline behavior and data boundaries](../../learning/track-c/01-start.md) | P01; P05 | Reuse in stages: Cost/network preflight, then data lifecycle | A02/A04 |
| `track-c/module-01/lesson-1.3` | [Diagnose the boundary before changing settings](../../learning/track-c/01-start.md) | P02; P08 | Reuse diagnosis: Layered troubleshooting at first use and capstone | A02/A05 |
| `track-c/module-02/lesson-2.1` | [Navigate the workspace by responsibility](../../learning/track-c/02-using.md) | P02 | Reuse orientation: Locate controls by responsibility | A03 |
| `track-c/module-02/lesson-2.2` | [Chat context, attachments and model switching](../../learning/track-c/02-using.md) | P03; P05 | Reuse in stages: Chat/context before attachment/export risks | A03/A04 |
| `track-c/module-02/lesson-2.3` | [Project instructions and cross-chat context](../../learning/track-c/02-using.md) | P03 | Reuse comparison: Project instructions versus cross-chat retrieval | A03 |
| `track-c/module-02/lesson-2.4` | [Saved memory versus conversation retrieval](../../learning/track-c/02-using.md) | P03 | Reuse comparison: Saved memory versus retrieving conversation evidence | A03 |
| `track-c/module-02/lesson-2.5` | [Reusable instructions and skill discovery](../../learning/track-c/02-using.md) | P03; P04 | Reuse in stages: Instruction example then capability/permission distinction | A03/A04 |
| `track-c/module-02/lesson-2.6` | [MCP tools versus ACP agents](../../learning/track-c/02-using.md) | P04 | Reuse route comparison: Connect concepts to one safe observable route | A04/A05 |
| `track-c/module-02/lesson-2.7` | [Local indexing and command discovery](../../learning/track-c/02-using.md) | P03 | Reuse retrieval task: Known marker; distinguish no match from absent record | A03/A05 |
| `track-c/module-02/lesson-2.8` | [Speech-to-text, inference and text-to-speech](../../learning/track-c/02-using.md) | P03 | Reuse concept; optional lab: Separate audio stages; platform and provider availability | A03/A04 |
| `track-c/module-02/lesson-2.9` | [Device-first storage and synchronization](../../learning/track-c/02-using.md) | P05 | Reuse lifecycle: Predict second-device behavior; lab optional | A04 |
| `track-c/module-02/lesson-2.10` | [Embedded browser is a distinct trust boundary](../../learning/track-c/02-using.md) | P03; P05 | Reuse concept; optional lab: Embedded browsing has separate platform/trust limits | A03/A04 |
| `track-c/module-02/lesson-2.11` | [Model, agent, skill and preference customization](../../learning/track-c/02-using.md) | P02; P03 | Selective reuse: First model setup and later broader customization | A02/A03 |
| `track-c/module-03/lesson-3.1` | [Choose a deployment topology](../../learning/track-c/03-deploy.md) | P06; P07 | Reuse in stages: Components before topology decisions | A01/A04 |
| `track-c/module-03/lesson-3.2` | [Infrastructure requirements and failure domains](../../learning/track-c/03-deploy.md) | P06; P07 | Reuse conceptual requirements: Explain dependencies; no resource provisioning | A01/A04 |
| `track-c/module-03/lesson-3.3` | [Single-host services and safe evaluation](../../learning/track-c/03-deploy.md) | P07 | Reuse paper evaluation: Single-host service relationships; execution deferred | A04 |
| `track-c/module-03/lesson-3.4` | [Helm, ingress, replicas and persistent state](../../learning/track-c/03-deploy.md) | P07 | Compare; operator lab deferred: Cluster and persistent-state trade-offs only | A01/A04 |
| `track-c/module-03/lesson-3.5` | [Infrastructure as code and cloud responsibility](../../learning/track-c/03-deploy.md) | P07 | Compare; operator lab deferred: Infrastructure ownership and cost; no AWS provisioning | A04 |
| `track-c/module-03/lesson-3.6` | [Anonymous hosted agent and isolation](../../learning/track-c/03-deploy.md) | P07 | Compare; public lab deferred: Anonymous deployment changes isolation and abuse concerns | A04 |
| `track-c/module-03/lesson-3.7` | [Version pinning, migrations and rollback](../../learning/track-c/03-deploy.md) | P07 | Reuse operational reasoning: Distinguish app rollback and data migration | A04 |
| `track-c/module-03/lesson-3.8` | [Recovery scope and encrypted state](../../learning/track-c/03-deploy.md) | P05; P07 | Reuse in stages: Backup is not sync; recovery planning later | A02/A04 |
| `track-c/module-03/lesson-3.9` | [Liveness, readiness and dependency probes](../../learning/track-c/03-deploy.md) | P07 | Reuse diagnostic reasoning: Liveness versus dependencies/readiness | A04 |
| `track-c/module-04/lesson-4.1` | [Runtime settings, build settings and administrative boundaries](../../learning/track-c/04-configure.md) | P06; P07 | Reuse ownership matrix: Build/runtime/admin boundaries; operational application later | A04 |
| `track-c/module-04/lesson-4.2` | [OIDC, SAML and sign-in sessions](../../learning/track-c/04-configure.md) | P07 | Reuse identity concepts: Authentication versus authorization before SSO specifics | A01/A04 |
| `track-c/module-04/lesson-4.3` | [Provisioning and stable identity matching](../../learning/track-c/04-configure.md) | P07 | Reuse lifecycle tabletop: Provisioning distinct from login; stable identifiers | A01/A04 |
| `track-c/module-04/lesson-4.4` | [Inference routes and billing boundaries](../../learning/track-c/04-configure.md) | P02; P06 | Reuse route reasoning: First billing comparison; architecture explanation later | A02/A04 |
| `track-c/module-05/lesson-5.1` | [Enrollment, organization access and anonymous sessions](../../learning/track-c/05-administer.md) | P07 | Reuse access tabletop: Enrollment/access/anonymous use; no admin changes | A04 |
| `track-c/module-05/lesson-5.2` | [Device trust, revocation and recovery](../../learning/track-c/05-administer.md) | P05; P07 | Reuse device incident: Revocation versus offline copy and recovery | A04 |
| `track-c/module-05/lesson-5.3` | [Encryption and trust boundaries](../../learning/track-c/05-administer.md) | P05; P06 | Reuse bounded threat model: Preserve source contradictions; no blanket privacy claims | A04 |

## Optional Track B boundary and reference reuse (9 lessons)

| Existing qualified ID | Existing lesson / source file | Proposed destination | Reuse or deferral rationale | Audit dependency |
|---|---|---|---|---|
| `track-b/module-01/lesson-11.1` | [Read an open-source project responsibly](../../learning/track-b/01-source-licensing-and-architecture.md) | Optional reference | Reference only: Open-source/source evidence literacy; fork/build work deferred | A06 |
| `track-b/module-01/lesson-11.2` | [Understand documented application boundaries](../../learning/track-b/01-source-licensing-and-architecture.md) | P06 | Selective read-only reuse: Component responsibilities; no feature work | A04 |
| `track-b/module-02/lesson-11.3` | [Trace a chat turn and state ownership](../../learning/track-b/02-conversation-runtime-and-context.md) | P06 | Selective read-only reuse: Context versus history; async engineering detail optional | A04 |
| `track-b/module-02/lesson-11.4` | [Compare provider abstractions, agents and tool lifecycles](../../learning/track-b/02-conversation-runtime-and-context.md) | P04; P06 | Selective read-only reuse: Provider/tool/agent responsibilities; concurrency lab deferred | A04 |
| `track-b/module-03/lesson-11.5` | [Translate workflow friction into a scoped requirement](../../learning/track-b/03-product-requirements-and-split-screen-prototype.md) | Deferred engineering | Preserve: Feature requirements outside checkpoint | A06 |
| `track-b/module-03/lesson-11.6` | [Prototype the proposed split-pane experience](../../learning/track-b/03-product-requirements-and-split-screen-prototype.md) | Deferred engineering | Preserve: No split-pane prototype | A06 |
| `track-b/module-04/lesson-11.7` | [Design explicit parent-child context boundaries](../../learning/track-b/04-threading-validation-and-contribution.md) | Deferred engineering | Preserve: No parent-child thread design or implementation | A06 |
| `track-b/module-04/lesson-11.8` | [Test a fork and write optional D06](../../learning/track-b/04-threading-validation-and-contribution.md) | Deferred engineering | Preserve: No fork testing or D06 production | A06 |
| `track-b/module-05/lesson-11.9` | [Technical vocabulary and curated references](../../learning/track-b/05-reference-library-and-glossary.md) | P01–P09 reference | Reference only: Term lookup at point of use; no memorization gate | A01 |

## Gaps without an existing dedicated lesson ID

| Proposed coverage | Best existing anchors | Planning treatment | Audit decision |
|---|---|---|---|
| Novice computing/network and configuration vocabulary | Core 1.4; Track C 4.1; Word Bank | Short point-of-use bridges in P02/P04/P06, only where current material assumes knowledge | A01 |
| Documentation literacy as a usable method | Core 1.9, 4.2 and 5.1 | Bring existing evidence, reference/tutorial distinctions and version-check habits together in P01 | A02 |
| Organization resource ownership and controls | Track C 4.1 and 5.1; current official Organization Resources guide | P07 candidate addition; do not invent a Track C lesson 5.4 or extend old DOC numbering | A03/A04 |
| Prediction and observed product behavior across everyday features | Track C 2.2–2.9; core 2.x | P03/P05 observation tasks, preserving blocked/not-tested status | A05 |
| Integrated product capstone before persuasive outputs | Core 8.1–8.2, 5.1–5.3 and 10.3 | P08/P09 study overlay; original deliverable completion remains separate | A05/A06 |

The baseline Track C inventory indexes 30 documentation pages and records a supplementary importer source. The current official index includes Organization Resources, absent as a dedicated lesson in that baseline. This establishes a candidate coverage gap, not a full new inventory or a finding that current admin material contains no related concepts. The audit should check whether existing content can absorb it before any new lesson is proposed.

## Reuse and progress preservation decision

Keep original files and manifest identifiers unchanged. Use a lesson's existing exercise where it actually demonstrates the new module outcome; add a transfer task only in a later authorized revision when the audit shows a gap. Do not ask the owner to repeat a full lesson merely because it appears in two planning rows: request a short diagnostic and revisit only the unproven concept. Existing answers may inform a review when supplied by the owner, but completion is never inferred from authored material or Git history.

Historical D01–D05 requirements still apply to those deliverables. This proposal delays their production priority, not their preservation. Roadmap research and owner-led engineering retain their separate section and acceptance gates. No proposed P label should be written into app storage without separately approved implementation and migration planning.
