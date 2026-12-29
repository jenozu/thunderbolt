# PL.00.01 — Product Learning Curriculum Audit

**Decision requested:** review this audit only. The existing curriculum is a useful research and portfolio scaffold, but it does not yet provide a dependable beginner path to independently understanding and using Thunderbolt. The primary gap is instructional scaffolding and practical product use, not demonstrated widespread factual fabrication. Preserve the strong conceptual explanations, source qualifications and synthetic exercises; prioritize foundational identity and first-use teaching before further communication artifacts or infrastructure depth.

Audit date: **2026-12-28 (America/Toronto)**. Baseline: [`f79f1e1095a0cea06da16cc4038e4b983a481662`](https://github.com/jenozu/thunderbolt/tree/f79f1e1095a0cea06da16cc4038e4b983a481662), main at checkout. Branch: `docs/pl-00-01-curriculum-audit`. Reviewer role: technical educator and curriculum reviewer. This records reviewer inspection, not learner completion.

## Navigation

- [Scope and method](#scope-and-method)
- [Curriculum-wide findings](#curriculum-wide-findings)
- [Factual findings and evidence confidence](#factual-findings-and-evidence-confidence)
- [Improvement priorities](#improvement-priorities)
- [Outstanding verification](#outstanding-verification)
- [Primary references reopened](#primary-references-reopened)
- [Complete inventory and individual assessments](#complete-inventory-and-individual-assessments)
- [Persistent audit register](LESSON-AUDIT-REGISTER.md)
- [Checkpoint status and handoff](STATUS.md)

## Scope and method

Read before assessment: root README, ROADMAP, `docs/PROJECT_FOCUS.md`, `MASTER_CHECKLIST.md`, `PROJECT_BRIEF.md`, `PROJECT_STATUS.md`; `learning/README.md`, all twelve session manifests and core session READMEs; instructor guide, notes, prompt, continuation, authoring checklist, portfolio map; research source/claim registers; Documentation Deep Dive README, inventory, source review, checklist and improvement backlog. Inspected the existing build parser, lesson reader, authoring guide and Word Bank authoring notes read-only to establish what actually constitutes a lesson, exercise, reading time and shared definition. No repository AGENTS.md was present in the checkout; the owner's supplied project instruction applies.

The current assignment explicitly bounds PL.00.01 to Product Learning despite older governance directing roadmap work. That older material was used to understand boundaries, not to initiate roadmap development. No master-checklist or personal-study completion was changed.

### What exists

The repository has **12 manifest collections, 34 modules, 84 lessons and 34 module exercises**. Its actual labels are Sessions 1–10, optional Track B, and Documentation Deep Dive under `learning/track-c`. There is no separate manifest literally named “Product Learning”. The app's distinct Roadmap area reads `research/thunderbolt-roadmap/`; it is not the documentation collection. ROADMAP also calls roadmap research “Track C”, creating a naming collision with documentation Track C. Full stable paths below prevent ambiguity.

| Collection | Modules | Lessons | Exercises | Audit treatment |
|---|---:|---:|---:|---|
| Core Sessions 1–10 | 24 | 45 | 24 | All inspected; communication/portfolio lessons retained to assess original course fit, without extending audit into a new marketing curriculum |
| Track B: modules 01, 02, 05 | 3 | 5 | 3 | Existing architecture, runtime and shared glossary inspected; proposed layouts/tests treated as conceptual, not product features |
| Track B: modules 03, 04 | 2 | 4 | 2 | Listed, excluded and unscored: proposed split-screen/thread implementation work |
| Documentation Deep Dive (`learning/track-c`) | 5 | 30 | 5 | All inspected, including appended technical sections and inline questions |
| **Total** | **34** | **84** | **34** | **80 reviewed; four explicitly excluded** |

All 80 in-scope lesson bodies, their shared exercises and relevant module discussion material were read. Review proceeded through core sessions in manifest order, then relevant architecture/reference material and each documentation category. The persistent register was initialized after inventory and updated for core review, then documentation/reference review. No excluded lesson is represented as individually audited.

Word Bank is an additional **81-entry reference dataset**, not 81 lessons. The canonical 27-term glossary lesson was read in full. Inspected dataset structure/IDs and sampled 13 entries: inference, conversation-state, session, skill, mcp, acp, docker-compose, local-first, authentication, authorization, oidc, end-to-end-encryption, key-escrow. The app builds legacy definitions from the Markdown glossary and adds JSON teaching fields. This is **not an 81-entry accuracy sign-off**. Further term verification is V08.

### Evidence limits

Lesson inventory, text, exercises, duration fields, definitions and internal inconsistencies are directly established from the pinned checkout. Sixteen public primary references were reopened for selected material claims, not every paragraph of every linked source. Existing research records were read as historical records, not credited as new verification by this reviewer. Upstream code excerpts linked by lessons were not independently re-audited in full. Technical scores are conservative judgments of the inspected explanation, qualification and evidence, not certification of a release.

The production Learning Hub returned an anonymous **302 redirect to Vercel SSO** on 2026-12-28. No authenticated rendered curriculum review or personal Thunderbolt execution occurred. UI findings here come from read-only source inspection; no layout/usability tests are claimed. No client/model/agent was installed, account connected, paid call made, tool invoked, backup restored or deployment requested.

### Reading the scores

Each in-scope lesson receives ten separate scores, in the requested order. These are **audit ratings**, not new lesson authoring standards, a revised curriculum or owner assessment.

| Code | Requested criterion | Interpretation used in this review |
|---|---|---|
| TA | Technical accuracy | Correctness, bounded claims and confidence in sources; an unverified claim is not automatically a factual error |
| ID | Instructional depth | Whether the text explains mechanisms rather than only naming or delegating them |
| CL | Clarity of explanation | Whether a beginner can follow the explanation as written |
| TS | Thunderbolt-specific relevance | Whether it teaches this product or a clearly connected communication task |
| PE | Practical examples | Presence and completeness of concrete worked examples, not only assigned investigations |
| PK | Prerequisite knowledge | Whether needed concepts are introduced or linked in a usable order |
| EA | Exercises and assessments | Alignment, transfer and available feedback; shared exercises are explicitly identified |
| SQ | Source quality | Primary evidence, claim proximity, specificity and revision/date limitations |
| LP | Learning progression | Fit to prior learning and the requested product-understanding objective |
| EV | Overall educational value | Holistic usefulness for this beginner's product learning; not an arithmetic average |

Scale: 1 absent/unusable; 2 weak/major gaps; 3 partial or adequate with material limitations; 4 strong with identifiable gaps; 5 unusually complete and well-supported for this audience. TA=3 often means plausible, qualified but insufficiently verified or explained, **not “factually wrong”**. Generic professional advice can be accurate (TA=4) while having limited immediate product relevance (TS=2). Classifications are reviewer judgments: **minor improvements** preserve the teaching core; **substantial revision** preserves useful material but needs major explanation/example/prerequisite work; **complete rewrite** means the instructional core is too thin to repair by local additions. No rewrite has been performed.

## Curriculum-wide findings

### C01 — Product mastery is assumed before it is established

Session 1 has nine lessons, but the first three comprise a short product introduction, three pillar bullets and a feature/benefit table. Core 2.1 delegates installation to current instructions; 2.2 delegates model settings; 2.3 assumes a trusted test connection. Session 3 then shifts into audience/positioning, Session 4 writing, and Sessions 6–7 campaign/social work. Twenty of the 45 core lessons are in Sessions 6–10. They have historical portfolio purpose, but many teach packaging or professional discussion before the learner has a reproducible everyday product workflow.

The explicit practical fixture (-2, 0, +1 inventory differences) in 2.2 and 8.2 is a strength, yet it tests model arithmetic more than workspace organization, project instructions, skill use, retrieval or data portability. Missing foundations are not solved by demanding a longer article from the learner. See core 1.1–1.3, 2.1–2.3, documentation 2.1–2.5/2.11.

### C02 — Observable template repetition, without attributing authorship

Documentation 1.1/1.2/1.3, 2.3/2.5/2.9/2.11 and other lessons repeat objectives beginning “Explain the concept and distinguish it from related system responsibilities” and “Identify trust boundaries, configuration dependencies and evidence needed for verification”. Another group repeats “Explain the relevant components, responsibilities and practical trade-offs” and “Recognize configuration-dependent behavior...”. Those objectives could be moved among unrelated topics without change.

The repeated investigation endings ask for a “labelled paper model and unresolved questions” or a “reasoned model with explicit assumptions”, followed by the same source-check and educational-explainer prompt. The local topic noun changes more often than the teaching structure. This is evidence of generic templating; it is **not proof of how an individual passage was authored**. An important exception: appended sections in documentation 2.2, 2.6, 2.9, 3.1, 4.2 and 5.3 add meaningful technical content and should not be discarded wholesale.

### C03 — Assigning the investigation replaces teaching the method

Core 2.1: “follow the current instructions”; 2.3: select a read-only connection “if available”; Track B 11.2: find actual symbols after checkout; documentation 3.4: reason about ingress/readiness/persistence after a single paragraph. These are valid research assignments for an experienced learner but insufficient instruction for a novice. Most documentation exercises produce paper plans, not observations of the product. A conceptual investigation can be useful, but it cannot be reported as a practical walkthrough.

Strong counterexamples are the traced shipping request (core 1.4), the stock tool's input/result (1.5), the numerical business-value example (1.8), and the fixed expected differences (2.2/8.2). They demonstrate that useful specificity already exists.

### C04 — Dense terminology without local prerequisite support

Core 1.3 introduces MCP and encrypted sync before explaining them; later lessons often say only to read the source. Documentation 3.2 packs HTTPS, logical replication, PGlite, bookkeeping, ingress and egress together. 3.5 jumps into Fargate/EKS/chart values; 4.3 uses SCIM, connection-scoped identifiers and SSO claims without an explicit mapping example. Documentation 5.3 has useful source detail but assumes account/data/wrapped keys and cutover concepts simultaneously.

The 27-term glossary plus Word Bank reduce lookup friction but do not teach these concepts in sequence. A link or modal cannot substitute for a mechanism when that mechanism is the lesson's objective. The glossary/runtime mismatch R02 also makes lookup less reliable.

### C05 — Reflection exists; independent feedback is thin

There are 32 shared module exercises for the 80 in-scope lessons. Therefore “no exercises anywhere” would be inaccurate. They frequently require explanation, design and self-review, which are useful. Documentation also has inline assessment/knowledge-check prompts; its shared exercise often repeats them verbatim. This checks recall of the same question rather than transfer to a new case.

The instructor guide has a useful four-dimension 0–2 rubric and instructor notes give core-module reasoning criteria. Neither provides equally specific feedback anchors for all 30 documentation lessons. Core 4.1 exercise 3 asks to rewrite a paragraph without supplying it; documentation 1.2's local-readability question expects reasoning not explained in its cost paragraph. Self-marked app completion is distinct from demonstrated mastery and must remain so.

### C06 — Primary citations are present, but source specificity varies

Many lessons use appropriate official docs and qualify untested behavior. These are strengths, not unsupported guarantees. Weaknesses: homepages stand in for exact setup guidance; most core second lessons have no explicit objective or direct product citation; architecture links on moving main are not a release pin. The protocol references differ across collections (core/reference use 2026-07-28, documentation uses MCP 2025-11-25). That difference is not itself an error: neither establishes Thunderbolt's negotiated version.

Pinned upstream observations in documentation 2.2/2.6/2.9/5.3 are materially stronger evidence than generic related-source bundles. They still need release-specific validation. A source link being accessible does not validate every statement attributed to it. The historic 30-page coverage percentage is dated and now misses O16.

### C07 — Repetition rarely increases difficulty

Workspace/model/agent distinctions repeat across core 1.1/1.4/1.6, documentation 1.1/2.1/2.6/2.11 and reference lessons. Privacy/billing qualifications recur throughout. Repetition is helpful if followed by a harder example; here many repetitions repeat the caveat instead. The same three-row inventory fixture returns in Session 8 without malformed data or a new product task. D01–D05 acceptance lists recur in the roadmap, preparation map and their closing lessons; they instruct packaging more than deepen understanding.

### C08 — Progression and study estimates do not communicate the same thing

Core has an ordered sequence; documentation explicitly permits any order, even though configuration/auth/sync/administration depend on earlier concepts. The docs curriculum mirrors the upstream sidebar, not a prerequisite map. Track B's relevant architecture is optional and separated from the first setup activity.

Session 1's 105-minute module sum versus its 120-minute session field is a confirmed metadata difference, not proof an estimate is false. App reading time is calculated from words/180, rounded up, and does not include exercises, troubleshooting or source study. Manifests hold module/session estimates, not per-lesson study budgets. The inventory preserves these distinctions; it does not invent equal time splits. Documentation's 725 minutes are category estimates (5 foundational ×15, 10 intermediate ×20, 15 advanced ×30), not measured learner durations.

### C09 — Missing first-use and feature understanding

Across the core, there is no full beginner walkthrough from access/backend choice to first chat, project instructions, explicit skill invocation and retrieval, with expected screen/output and an error branch. Documentation mentions these features but mostly asks the learner to design a test. File extraction versus original bytes, unavailable attachments on a second device, exported copies, agent switching and model selection need a connected task-level explanation before authoring public education.

Current Organization Resources (O16) is a concrete missing documentation page, not a reason to implement anything. Many current-page details (e.g. invocation constraints, organization/personal exceptions, imported connection settings) need a freshness pass. This audit identifies that gap but does not add a new lesson or revise the curriculum.

## Factual findings and evidence confidence

| ID | Classification | Evidence and effect | Affected lessons |
|---|---|---|---|
| R01 | Confirmed internal metadata difference | `learning/session-01/session.json`: module minutes 15+20+20+20+15+15=105; session minutes=120; README says 90–120. Needs explanation of buffer or consistent labeling, not an invented actual duration. | Core Session 1 inventory |
| R02 | Confirmed internal terminology inconsistency | Track B 11.3 defines conversation state as stored history/metadata, separately identifying view/request state; 11.9 includes “associated transient runtime state”. Both taxonomies can be useful, but the same term changes scope without warning. | Track B 11.3/11.9; Word Bank legacy definition |
| F01 | Confirmed current-source qualification missing; runtime not tested | Documentation 1.3 says settings are read at startup. O06/O07 describe provider variables imported into stored connections once, with later environment changes ignored in favor of admin-managed records. Restart advice cannot be generalized to all effective settings. This is an overbroad explanation, not proof every lesson setting is wrong. | Documentation 1.3/4.1; model configuration context |
| F02 | Incomplete scope explanation | O11 describes account saved-memory and global “Reference earlier chats” exceptions to project-only retrieval. The project lesson's “context boundary” explanation needs those conditions; it is not evidence that any actual isolation failed. | Documentation 2.3/2.4 |
| F03 | Confirmed current coverage gap | Original documentation INVENTORY lists 30 indexed pages and three Administer lessons; current index includes Organization Resources (O16) as another page. Historic 30/30 is a dated statement, not current comprehensive coverage. No new lesson authored here. | Documentation module 05 / inventory |
| F04 | Important permission-policy omission | O02 distinguishes server-level control for MCP from inline external-agent approvals. General mediation/approval teaching in core 1.5/1.7/2.3 and documentation 2.6 does not make this operational difference explicit enough. Do not assume per-call native MCP approval. | Integration/privacy lessons |
| U01 | Confirmed disagreement between official pages; product default unresolved by audit | O01 retains optional-E2EE wording; O08 says sync encryption is always on. The lessons generally preserve the discrepancy. Treat it as V02, not a fabricated lesson claim or unconditional security guarantee. | Core 1.7; documentation 2.9/5.3; glossary |
| U02 | Unverified implementation/version claims | Existing lessons cite pinned upstream source `0357906...` and moving-main architecture; this audit did not reproduce the installed behavior. Standalone access, actual encrypted fields, recovery, adapters, transport and import/export are not independently certified. | Architecture and documentation advanced sections |
| U03 | Unverified provider entitlement and benefit hypotheses | No lesson test here establishes a subscription allowance, token saving, reduced switching, productivity improvement or campaign outcome. Many lessons correctly mark these hypothetical/unresolved. | Core 1.8/2.4/3–8 |

No broad claim of rampant confirmed technical errors is justified by this inspection. The dominant confirmed problems are pedagogical and internal consistency. Do not convert a lack of testing into a falsehood, or a source-backed description into firsthand evidence.

## Improvement priorities

These are **recommended improvement priorities and dependencies**, not a revised lesson sequence, curriculum design or authorization to rewrite. Stable IDs are unchanged. The register provides the classification for every lesson; this list explains order of investment.

| Priority | Existing lessons to address | Why first / dependency |
|---|---|---|
| P0 — identity and first successful use | Core 1.1–1.3 (especially rewrite 1.2), 2.1 (rewrite), 2.2; documentation 1.1/2.1/2.11/4.4 | A correct category definition and a reproducible first chat are prerequisites for judging features or teaching the product. Resolve supported access/backend/model route before asking for an article or integration. |
| P0 — route, data and permission literacy | Core 1.4–1.7, 2.3; documentation 2.6/2.9/5.3; reference 11.9 | Preserve strong material, make the existing flow/approval distinctions operational and reconcile terminology. Needed before model, agent, attachment or tool decisions. Source disagreement V02 must be explicit. |
| P1 — everyday product capabilities | Documentation 2.2–2.5, 2.7, 2.8, 2.10/2.11; core 8.1/8.2 | First-use knowledge should support explaining projects, memory, skill selection, retrieval, files, voice and browser boundaries. These build on the routing and data concepts; they cannot be inferred from the feature list. |
| P1 — architecture that explains current behavior | Track B 11.1–11.4; documentation 3.1/4.1 | Explain why client/backend/local database/sync differ, using an identified source revision. Keep proposed UI/feature implementation excluded. Needed to resolve access/configuration confusion rather than to begin engineering. |
| P2 — evidence and educational communication | Core 1.8/1.9, 3.1–3.4, 4.1–4.4, 5.1–5.4, 8.3/8.4, 10.3/10.4 | Useful once the learner has actual product observations. Improve examples and assessment feedback before relying on article/demo production as evidence of understanding. |
| P3 — operator depth | Documentation 1.3, 3.2–3.9, 4.2/4.3, 5.1/5.2 | Several need complete instructional rewrites, but advanced K8s/AWS/SCIM depth should not block foundational product use. Need explicit infrastructure/identity prerequisites and current release evidence first. |
| P4 — historical portfolio packaging | Core 6–7, 9, 10.1/10.2 | Preserve existing work and useful communication guidance. These are lower priority for the immediate goal. Do not expand marketing, portfolio site work or contract preparation as part of PL.00.01. |

Dependencies: understanding workspace versus executor precedes route selection; a supported route precedes output verification; knowing actual product behavior precedes comparing benefits; knowing storage/sync/inference boundaries precedes privacy explanations; authentication/authorization/provisioning distinctions precede SCIM/offboarding; reproducible observations precede instructional articles and demos. This is the rationale for prioritization, not a replacement curriculum.

## Outstanding verification

All lesson **reading and audit scoring** in scope are complete. The following remain **product/research verification**, with no claim they passed. No further execution is authorized by this checklist; use it to scope later owner-approved work.

| ID | Open question / affected lessons | Required evidence to close |
|---|---|---|
| V01 | Supported client/access/backend, standalone versus sign-in, exact first-use controls; core 2.1/2.2, documentation 1.1/2.1/3.1/3.2 | Installed client/server versions, platform/mode, source/release correspondence and sanitized first-use results. An inaccessible production page is not a product test. |
| V02 | Optional/always-on encryption wording, specific encrypted data and recovery/escrow; core 1.7, documentation 2.9/5.3 | Pinned release/settings and functional field/storage/recovery checks under authorized synthetic conditions. Existing source assertions must remain distinguished from runtime. No cryptanalysis is proposed. |
| V03 | Actual native MCP transports/tool control and external-agent sessions/skills/permission support | Chosen compatible versions and read-only synthetic input/result/denial observations. Distinguish server enablement from per-action approval; never assume tool transfer across routes. |
| V04 | Specific external-agent authentication/subscription eligibility/quotas/API billing | Current official provider/adapter policy plus authorized observed authentication and billing route. Existing research can inform a later check; no account access or new charges here. |
| V05 | Freshness of historical planned-versus-shipped labels | Current official release/source evidence, kept separate from roadmap-development implementation. No roadmap feature research undertaken beyond recognizing dated references. |
| V06 | Audience fit, writing teach-back, meaningful workflow outcomes | Real but bounded owner-approved synthetic observations and actual reader feedback; no invented customer research, analytics or savings. |
| V07 | Upstream architecture, service/configuration/chart/upgrade claims | Independently read exact files/sections at a chosen revision and reconcile docs with that release. This audit has not re-audited every pinned source or deployed stack. |
| V08 | Full Word Bank accuracy and lesson association | Review all 81 entry fields plus canonical definitions against relevant primary sources. Thirteen sampled entries are insufficient for blanket sign-off; text-match associations are not validated prerequisite mappings. |
| V09 | Import/export, attachments, format/branch preservation | Synthetic archive preview/import/export inspection against a named release; existing pinned source remains source-only evidence. No private backup used. |
| V10 | Projects/memory/history/search/skill selection/settings exceptions | Current page-by-page revalidation plus deterministic fake chats, exact terms, settings combinations and observable expected results. O11 already identifies a scope qualification. |
| V11 | Voice and browser behavior by platform | Harmless permission/activation/error observations on the selected client; no speech or panel test occurred. |
| V12 | Sync/conflicts/device revocation/backup and offline data | Controlled synthetic two-device and recovery observations, named configuration and explicit local/server/export distinctions; no destructive account action here. |
| V13 | SSO/SCIM/enrollment/offboarding/current-session behavior | Current official authentication, provisioning, user/access and device documentation, then separately authorized synthetic lifecycle tests. Not revalidated end-to-end here. |
| V14 | Current public-document coverage beyond original 30 | Reconcile O16 and current sidebar/internal links against a selected source snapshot; investigate additional/unlinked pages. A full website crawl was not performed. |

## Primary references reopened

Accessed through public retrieval on 2026-12-28. These are selected-source checks, not a full re-audit of all linked pages or proof of installed behavior. The observation column states what was used. Historical sources not reopened remain in each lesson’s inventory and in V07/V10/V13.

| Ref | Primary source | Use and limitation |
|---|---|---|
| O01 | [Introduction](https://www.thunderbolt.io/docs/) | Product identity, backend wording, optional-E2EE wording and current sidebar. |
| O02 | [Connections](https://www.thunderbolt.io/docs/using/connections/) | MCP/native assistant versus external-agent route; route compatibility remains version-specific. |
| O03 | [Skills](https://www.thunderbolt.io/docs/using/skills/) | Fields, invocation and tool-capability conditions; not a tested skill. |
| O04 | [Apps and Sync](https://www.thunderbolt.io/docs/using/apps-and-sync/) | Local data, per-device sync, device-only data and current client/backend guidance. |
| O05 | [FAQ](https://www.thunderbolt.io/docs/faq/) | Product identity, cost and local/synced-data distinction; not personal billing evidence. |
| O06 | [Models](https://www.thunderbolt.io/docs/self-hosting/models/) | User versus server credentials/billing and provider-variable import exception. |
| O07 | [Configuration](https://www.thunderbolt.io/docs/self-hosting/configuration/) | Configuration categories and setting-specific startup/build/import lifecycle. |
| O08 | [Security and Privacy](https://www.thunderbolt.io/docs/admin/security-and-privacy/) | Detailed always-on-sync-encryption wording, own-key and organization-key exceptions. |
| O09 | [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/) | Service list, evaluation/production distinctions and untested reference sizing. |
| O10 | [Monitoring](https://www.thunderbolt.io/docs/self-hosting/monitoring/) | Public liveness and protected dependency probes; model probes make requests. |
| O11 | [Projects](https://www.thunderbolt.io/docs/using/projects/) | Project instructions, keyword retrieval, account-memory/history exceptions and no shared file library. |
| O12 | [Chat](https://www.thunderbolt.io/docs/using/chat/) | Model/agent selection, attachment-locality/extraction and exports. |
| O13 | [MCP specification 2026-07-28](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/index.mdx) | Link opens; general host/client/server roles, not evidence of Thunderbolt negotiated version. |
| O14 | [Voice](https://www.thunderbolt.io/docs/using/voice/) | Voice stages, activation flow, speech-provider dependency; not a microphone test. |
| O15 | [In-app browser](https://www.thunderbolt.io/docs/features/webview/) | Current availability versus tested-platform distinction, direct website traffic and private-session limits. |
| O16 | [Organization Resources](https://www.thunderbolt.io/docs/admin/organization-resources/) | Current sidebar page absent from original documentation inventory. |

## Complete inventory and individual assessments

Disposition totals for 80 reviewed lessons: **23 minor improvements; 49 substantial revisions; 8 complete rewrites**. Four excluded lessons are inventoried without scores. No priority is inferred solely from severity: a weak cloud-deployment lesson need not be improved before the first-use foundation.

Every lesson below records its actual source, module/sequence, objective availability, duration evidence, exercise/assessment and references. A missing objective is reported as missing, rather than silently inventing one. Module exercises are shown once in their full module context and linked to each constituent lesson. Source lines are pinned to the audit baseline. Explicit documentation study-category estimates come from the existing INVENTORY calculation, not new time allocations. App reading estimates use the actual loaded lesson text and existing words/180 calculation.

### session-01 / module-01 — Product identity

Collection: **Product foundations**; manifest sequence **1.1**. Module study estimate **15 min**, collection estimate **120 min**. Manifest: [session-01/session.json](../../learning/session-01/session.json). Module source: [01-product-identity.md](../../learning/session-01/01-product-identity.md).

**Existing prerequisite/objective context:** 90–120 minutes. No prerequisites. Read one module at a time; answer in your own words and seek feedback before advancing.

**Shared exercise and assessment context:** `session-01/module-01/exercise-01` — First impressions. Existing questions follow; shared by this module, not a separate exercise per lesson.

Spend ten minutes exploring the homepage independently. Answer in your own words:
1. What do you believe Thunderbolt is?
2. What problem is it trying to solve?
3. What makes it different from ChatGPT or Claude?
4. Who would benefit most?
5. What interests you personally?
6. What confused you or could be explained better?

Submit answers for review before Module 02. Save original observations in research/product-notes.md. No completion claimed.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1.1 | 4 | 2 | 4 | 5 | 2 | 3 | 3 | 3 | 4 | 3 | Substantial revision |
| 1.2 | 3 | 2 | 3 | 4 | 2 | 2 | 3 | 2 | 3 | 2 | Complete rewrite |
| 1.3 | 3 | 3 | 3 | 4 | 2 | 3 | 3 | 3 | 3 | 3 | Substantial revision |

#### session-01/module-01/lesson-1.1 — What is Thunderbolt?

**Inventory:** position 1 within module 1 of collection 1; [source at line 2](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-01/01-product-identity.md#L2).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 15 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://www.thunderbolt.io/](https://www.thunderbolt.io/).

**Assessment — Substantial revision:** The opening correctly distinguishes workspace from LLM, but “compatible models, agents and tools” never identifies a first task or what is actually on screen. The conceptual workspace diagram supplies categories, not a request trace. Homepage browsing and six first-impression questions cannot check whether the novice understands backend versus client. No explicit objectives or prerequisites appear in this lesson.

**Factual status / verification:** Product identity supported by O01; platform/setup remains V01.

#### session-01/module-01/lesson-1.2 — Three pillars

**Inventory:** position 2 within module 1 of collection 1; [source at line 14](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-01/01-product-identity.md#L14).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 15 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Complete rewrite:** “Choose your AI”, “Bring your tools” and “Keep your independence” are three benefit bullets with no explanation, example, conditions or direct citation. Local-first is introduced before its meaning is taught. The shared first-impressions exercise does not test these pillars individually. This is positioning copy rather than a usable lesson.

**Factual status / verification:** No confirmed false claim; product benefit/independence conditions require V01/V02.

#### session-01/module-01/lesson-1.3 — Features versus benefits

**Inventory:** position 3 within module 1 of collection 1; [source at line 19](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-01/01-product-identity.md#L19).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 15 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Substantial revision:** The feature/benefit table is useful and the cloud-data caveat is sound. However “MCP” and “Encrypted synchronization” remain unexplained at first encounter, and transparency/customization are listed without a concrete user decision or counterexample. The shared exercise asks differentiation without providing evidence for a fair comparison. It needs a worked conditional benefit example, not more feature bullets.

**Factual status / verification:** General distinctions supported by O01/O02; encryption defaults unresolved V02.

### session-01 / module-02 — Product ecosystem

Collection: **Product foundations**; manifest sequence **1.2**. Module study estimate **20 min**, collection estimate **120 min**. Manifest: [session-01/session.json](../../learning/session-01/session.json). Module source: [02-product-ecosystem.md](../../learning/session-01/02-product-ecosystem.md).

**Existing prerequisite/objective context:** 20 minutes including practice. Complete Product identity first. Distinguish a workspace, an agent harness, a model endpoint and a tool.

**Shared exercise and assessment context:** `session-01/module-02/exercise-01` — Trace a task. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Draw the four roles for a fictional inventory exception report and identify which role checks stock.
2. Explain how the same visible workspace might use a different inference route.
3. Which information would you need before claiming a model is free to use?

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1.4 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | 3 | 4 | Minor improvements |

#### session-01/module-02/lesson-1.4 — Follow the request through the stack

**Inventory:** position 1 within module 2 of collection 1; [source at line 2](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-01/02-product-ecosystem.md#L2).

**Existing learning objectives:** 20 minutes including practice. Complete Product identity first. Distinguish a workspace, an agent harness, a model endpoint and a tool.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 20 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../assets/diagrams/layers.svg`; [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/using/connections](https://www.thunderbolt.io/docs/using/connections).

**Assessment — Minor improvements:** The shipping request traces workspace, harness, model and optional tool, defines token/inference/API, and corrects direct-ERP-access confusion. Its four-role exercise tests transfer. The missing step is mapping each role to an actual Thunderbolt control; layers.svg is explicitly conceptual. Twenty minutes also contains practice and many new terms without an intermediate check.

**Factual status / verification:** O01/O02 support route distinctions; exact UI mapping V01.

### session-01 / module-03 — Core technologies: MCP, ACP, agents, skills

Collection: **Product foundations**; manifest sequence **1.3**. Module study estimate **20 min**, collection estimate **120 min**. Manifest: [session-01/session.json](../../learning/session-01/session.json). Module source: [03-core-technologies.md](../../learning/session-01/03-core-technologies.md).

**Existing prerequisite/objective context:** 20 minutes with Lesson 1.6 and exercise. Distinguish Model Context Protocol (MCP), Agent Client Protocol (ACP), agents and skills. Prerequisite: Module 02.

**Shared exercise and assessment context:** `session-01/module-03/exercise-01` — Protocol reasoning. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Explain ACP and MCP to a shipping manager without using either acronym in the explanation.
2. A built-in assistant has a stock tool but an external agent cannot find it. Explain a plausible cause and how to verify it.
3. Design a packing-check skill and describe one thing it cannot do.
4. Explain why successful ACP connection does not establish which billing allowance is consumed.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1.5 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 3 | 4 | 4 | Minor improvements |
| 1.6 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 3 | 4 | 4 | Minor improvements |

#### session-01/module-03/lesson-1.5 — MCP: access to external capabilities

**Inventory:** position 1 within module 3 of collection 1; [source at line 2](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-01/03-core-technologies.md#L2).

**Existing learning objectives:** 20 minutes with Lesson 1.6 and exercise. Distinguish Model Context Protocol (MCP), Agent Client Protocol (ACP), agents and skills. Prerequisite: Module 02.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 20 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/connections](https://www.thunderbolt.io/docs/using/connections).

**Assessment — Minor improvements:** SKU A-100 returning quantity 7 is a concrete request/result example; authentication and accuracy are distinguished well. “Host”, “client”, “server”, “resources” and “prompts” arrive in a compressed paragraph without a sequence diagram or observable tool-discovery example. Module-level protocol questions are useful but do not test a malformed or denied lookup.

**Factual status / verification:** O02 and O13 support bounded MCP role; installed protocol support V03.

#### session-01/module-03/lesson-1.6 — ACP, agents and skills

**Inventory:** position 2 within module 3 of collection 1; [source at line 8](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-01/03-core-technologies.md#L8).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 20 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../assets/diagrams/protocols.svg`; [https://agentclientprotocol.com/get-started/introduction](https://agentclientprotocol.com/get-started/introduction); [https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/index.mdx](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/index.mdx); [https://www.thunderbolt.io/docs/using/connections](https://www.thunderbolt.io/docs/using/connections).

**Assessment — Minor improvements:** ACP versus MCP is explained through a coding-agent/stock-lookup contrast, with a good packing-skill limit and billing warning. “Negotiate capabilities” and session/update/permission/cancellation are named rather than traced through one exchange. The module has no stepwise skill invocation in Thunderbolt, so conceptual understanding is stronger than operational readiness.

**Factual status / verification:** O02/O03 support roles; particular adapters and allowances V03/V04.

### session-01 / module-04 — Privacy and independence

Collection: **Product foundations**; manifest sequence **1.4**. Module study estimate **20 min**, collection estimate **120 min**. Manifest: [session-01/session.json](../../learning/session-01/session.json). Module source: [04-privacy-independence.md](../../learning/session-01/04-privacy-independence.md).

**Existing prerequisite/objective context:** 20 minutes with practice. Trace storage, inference, sync and tool boundaries; distinguish local-first and local-only.

**Shared exercise and assessment context:** `session-01/module-04/exercise-01` — Privacy review. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Identify four places a fictional invoice might travel and one control for each.
2. Explain why local-first storage does not make a cloud prompt private from the cloud provider.
3. Compare local inference and self-hosting; give one scenario where they differ.
4. Which settings and provider terms would you verify before recommending a deployment?

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1.7 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 3 | 4 | 4 | Minor improvements |

#### session-01/module-04/lesson-1.7 — Where information travels

**Inventory:** position 1 within module 4 of collection 1; [source at line 2](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-01/04-privacy-independence.md#L2).

**Existing learning objectives:** 20 minutes with practice. Trace storage, inference, sync and tool boundaries; distinguish local-first and local-only.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 20 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../assets/diagrams/privacy-boundaries.svg`; [https://www.thunderbolt.io/privacy/](https://www.thunderbolt.io/privacy/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/using/connections](https://www.thunderbolt.io/docs/using/connections).

**Assessment — Minor improvements:** The packing-list example follows local storage, inference, sync and a remote tool, and correctly separates deletion from downstream retention. “Check ... settings” supplies no field names or sample settings evidence. The opening assumes the reader can distinguish transit encryption, E2EE and sovereignty after brief definitions; a completed boundary table is missing.

**Factual status / verification:** O04/O05/O08 show documented boundaries and wording conflict; V02 remains open.

### session-01 / module-05 — Business value

Collection: **Product foundations**; manifest sequence **1.5**. Module study estimate **15 min**, collection estimate **120 min**. Manifest: [session-01/session.json](../../learning/session-01/session.json). Module source: [05-business-value.md](../../learning/session-01/05-business-value.md).

**Existing prerequisite/objective context:** 15 minutes. Identify tasks, baseline effort, potential benefit and limitations. Prerequisite: product ecosystem and privacy.

**Shared exercise and assessment context:** `session-01/module-05/exercise-01` — Calculate and challenge value. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Calculate net monthly time saved if the synthetic workflow needs 45 minutes of maintenance per month.
2. Name a measurable quality criterion and an outcome that would invalidate the automation.
3. Write one benefit hypothesis for an internal ERP analyst and identify its necessary proof.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1.8 | 4 | 4 | 4 | 4 | 5 | 4 | 3 | 2 | 4 | 4 | Minor improvements |

#### session-01/module-05/lesson-1.8 — Translate a feature into a measurable outcome

**Inventory:** position 1 within module 5 of collection 1; [source at line 2](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-01/05-business-value.md#L2).

**Existing learning objectives:** 15 minutes. Identify tasks, baseline effort, potential benefit and limitations. Prerequisite: product ecosystem and privacy.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 15 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** The twelve-order, 90-to-45-second example includes review and maintenance costs and explicitly labels numbers synthetic. The exercise extends it by deducting 45 monthly minutes. The proposed reusable skill and validator benefits have no observed Thunderbolt output, and time/error/repeatability measures lack a sample recorded result. Keep the calculation; strengthen product transfer rather than imply real savings.

**Factual status / verification:** Arithmetic checked: 180 minus 45 = 135 minutes/month; no product-performance claim verified.

### session-01 / module-06 — Product direction and reflection

Collection: **Product foundations**; manifest sequence **1.6**. Module study estimate **15 min**, collection estimate **120 min**. Manifest: [session-01/session.json](../../learning/session-01/session.json). Module source: [06-product-direction.md](../../learning/session-01/06-product-direction.md).

**Existing prerequisite/objective context:** 15 minutes plus reflection. Read a roadmap responsibly and prepare for firsthand testing.

**Shared exercise and assessment context:** `session-01/module-06/exercise-01` — Teach back and prepare. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Explain Thunderbolt in three sentences to a warehouse manager and again to a developer.
2. Classify one documented, one planned and one unknown capability; cite the evidence and condition for each.
3. Draw your intended test route and identify where data and credentials travel.
4. Identify one question to investigate before Session 2 and one claim you will avoid until personally tested.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1.9 | 4 | 3 | 4 | 5 | 3 | 4 | 4 | 4 | 4 | 4 | Minor improvements |

#### session-01/module-06/lesson-1.9 — Separate current functionality from plans

**Inventory:** position 1 within module 6 of collection 1; [source at line 2](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-01/06-product-direction.md#L2).

**Existing learning objectives:** 15 minutes plus reflection. Read a roadmap responsibly and prepare for firsthand testing.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 15 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://www.thunderbolt.io/roadmap/](https://www.thunderbolt.io/roadmap/); [https://github.com/thunderbird/thunderbolt/releases](https://github.com/thunderbird/thunderbolt/releases); `../../docs/INNOVATION_BACKLOG.md`.

**Assessment — Minor improvements:** The evidence ladder, release/date warning and native-versus-external distinction are valuable. The learner must find and classify three capabilities without a worked claim-register row. It mixes planned-status reading and independent feature ideas into a foundation reflection; freshness checks should remain a bounded caveat, not become roadmap-development study.

**Factual status / verification:** Historical roadmap statements are date-qualified; current availability V05, not investigated as development scope.

### session-02 / module-01 — Setup and model routes

Collection: **Hands-on testing**; manifest sequence **2.1**. Module study estimate **60 min**, collection estimate **120 min**. Manifest: [session-02/session.json](../../learning/session-02/session.json). Module source: [01-setup-and-model-routes.md](../../learning/session-02/01-setup-and-model-routes.md).

**Existing prerequisite/objective context:** Finish Session 1. Allow 60 minutes for this module, including setup. Record version, route, configuration and reproducible results.

**Shared exercise and assessment context:** `session-02/module-01/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Describe your setup and expected result without including any credential.
2. Which observation would establish a working inference route, and which would establish only sign-in?
3. Compare actual output with expected differences. What failed or remains unknown?

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 2.1 | 4 | 2 | 3 | 5 | 3 | 2 | 3 | 3 | 4 | 2 | Complete rewrite |
| 2.2 | 4 | 3 | 4 | 5 | 4 | 4 | 3 | 3 | 4 | 3 | Substantial revision |

#### session-02/module-01/lesson-2.1 — Prepare a reproducible test environment

**Inventory:** position 1 within module 1 of collection 2; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-02/01-setup-and-model-routes.md#L3).

**Existing learning objectives:** Finish Session 1. Allow 60 minutes for this module, including setup. Record version, route, configuration and reproducible results.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 60 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://www.thunderbolt.io/](https://www.thunderbolt.io/); [https://github.com/thunderbird/thunderbolt/releases](https://github.com/thunderbird/thunderbolt/releases).

**Assessment — Complete rewrite:** “Follow the current instructions for your operating system” outsources the central setup teaching. It names installer/auth/backend errors but gives no supported initial path, backend decision, observed screens, expected sign-in state or completed blocker example. A novice cannot perform the requested reproducible setup from this lesson alone. The 60-minute estimate covers two lessons and setup, not this text alone.

**Factual status / verification:** O01/O04 establish deployment dependencies; actual platform/install V01 untested.

#### session-02/module-01/lesson-2.2 — Connect a supported model and establish a baseline

**Inventory:** position 2 within module 1 of collection 2; [source at line 12](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-02/01-setup-and-model-routes.md#L12).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 60 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/).

**Assessment — Substantial revision:** The fixed three-row fixture and -2/0/+1 expected differences are strong. “Consult current model settings documentation” has no direct Models link, and endpoint configuration, local-server readiness and selected-agent checks are absent. It asks for repetition and measured latency without showing a filled result log. Accurate baseline design does not yet teach connection setup.

**Factual status / verification:** Arithmetic checked; O06 gives model routes; installed configuration V01/V04.

### session-02 / module-02 — Integrations and evidence

Collection: **Hands-on testing**; manifest sequence **2.2**. Module study estimate **60 min**, collection estimate **120 min**. Manifest: [session-02/session.json](../../learning/session-02/session.json). Module source: [02-integrations-and-evidence.md](../../learning/session-02/02-integrations-and-evidence.md).

**Existing prerequisite/objective context:** 60 minutes including practice. Distinguish connectivity, permission, invocation and correct results.

**Shared exercise and assessment context:** `session-02/module-02/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Design a read-only tool test and explain the exact permission boundary.
2. Explain how you would distinguish an authentication problem from a tool result problem.
3. Record one real test or blocker in the log; what claim does it support?
4. List the evidence needed before writing A01's subscription conclusion.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 2.3 | 4 | 3 | 4 | 5 | 4 | 4 | 3 | 3 | 4 | 3 | Substantial revision |
| 2.4 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | 3 | 4 | 3 | Substantial revision |

#### session-02/module-02/lesson-2.3 — Test one documented connection safely

**Inventory:** position 1 within module 2 of collection 2; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-02/02-integrations-and-evidence.md#L3).

**Existing learning objectives:** 60 minutes including practice. Distinguish connectivity, permission, invocation and correct results.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 60 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/connections](https://www.thunderbolt.io/docs/using/connections).

**Assessment — Substantial revision:** It separates tool appearance, approval, invocation and final-answer correctness, and permits a valid blocked result. But “trusted, read-only test connection if available” provides neither a concrete fixture nor an example server response or denied call. Troubleshooting names layers without a decision path or expected UI evidence.

**Factual status / verification:** O02 supports route distinction; safe tool fixture/transport V03.

#### session-02/module-02/lesson-2.4 — Investigate external-agent authentication and preserve evidence

**Inventory:** position 2 within module 2 of collection 2; [source at line 11](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-02/02-integrations-and-evidence.md#L11).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 60 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../deliverables/02-technical-writing/article-ideas.md`; `../../research/testing-log.md`.

**Assessment — Substantial revision:** The subscription question is explicitly unresolved and the evidence-log fields are unusually useful. The learner is sent to unspecified provider policies without a worked eligibility/credential/billing distinction or a bounded list of what to check. This can absorb the whole session without establishing basic product operation. Preserve it as evidence literacy rather than a prerequisite to first chat.

**Factual status / verification:** No entitlement asserted. Specific provider/adapter allowance V04; no account tests performed.

### session-03 / module-01 — Audience research

Collection: **Audience and positioning**; manifest sequence **3.1**. Module study estimate **50 min**, collection estimate **105 min**. Manifest: [session-03/session.json](../../learning/session-03/session.json). Module source: [01-audience-research.md](../../learning/session-03/01-audience-research.md).

**Existing prerequisite/objective context:** Complete Sessions 1–2 or document blockers. Use 50 minutes to identify audience hypotheses and evidence. Distinguish user, buyer and administrator.

**Shared exercise and assessment context:** `session-03/module-01/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Identify two audience hypotheses and cite one piece of evidence for each.
2. Choose one audience and describe a job, pain point and plausible alternative.
3. Write an objection and identify what you must verify before answering.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 3.1 | 4 | 4 | 4 | 4 | 4 | 3 | 3 | 3 | 4 | 3 | Minor improvements |
| 3.2 | 4 | 3 | 4 | 3 | 4 | 3 | 3 | 3 | 4 | 3 | Substantial revision |

#### session-03/module-01/lesson-3.1 — Find a problem worth solving

**Inventory:** position 1 within module 1 of collection 3; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-03/01-audience-research.md#L3).

**Existing learning objectives:** Complete Sessions 1–2 or document blockers. Use 50 minutes to identify audience hypotheses and evidence. Distinguish user, buyer and administrator.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 50 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/).

**Assessment — Minor improvements:** User/buyer/admin are differentiated and organizational positioning is cited rather than presented as market share. Three plausible audience hypotheses remain generic: there is no annotated Thunderbolt issue or observation connecting a pain to evidence. The learner is told to sample discussions without an example of coding a theme or rejecting weak evidence.

**Factual status / verification:** O01 supports organizational positioning; audience hypotheses remain untested, not factual errors.

#### session-03/module-01/lesson-3.2 — Choose an audience and evaluate alternatives

**Inventory:** position 2 within module 1 of collection 3; [source at line 10](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-03/01-audience-research.md#L10).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 50 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Substantial revision:** The shipping-coordinator quotation is clearly a scenario and the spreadsheet alternative prevents AI-first bias. Seven comparison criteria are named but none is applied to Thunderbolt with evidence; there is no worked alternatives table. The shared exercise asks selection and objections, but not a disconfirming observation or product fit threshold.

**Factual status / verification:** Competitor superiority is not asserted; comparisons still need equivalent evidence V06.

### session-03 / module-02 — D01 positioning brief

Collection: **Audience and positioning**; manifest sequence **3.2**. Module study estimate **55 min**, collection estimate **105 min**. Manifest: [session-03/session.json](../../learning/session-03/session.json). Module source: [02-d01-positioning-brief.md](../../learning/session-03/02-d01-positioning-brief.md).

**Existing prerequisite/objective context:** Identify one audience and evidence-backed positioning; prepare D01.

**Shared exercise and assessment context:** `session-03/module-02/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Draft a positioning sentence in your own words and label every factual or inferred clause.
2. Propose three education opportunities, with evidence and audience impact.
3. Self-review your D01 against the roadmap criteria; what is missing?

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 3.3 | 4 | 3 | 4 | 3 | 4 | 4 | 3 | 3 | 4 | 3 | Substantial revision |
| 3.4 | 4 | 3 | 4 | 3 | 4 | 3 | 3 | 3 | 4 | 3 | Substantial revision |

#### session-03/module-02/lesson-3.3 — Build a defensible positioning statement

**Inventory:** position 1 within module 2 of collection 3; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-03/02-d01-positioning-brief.md#L3).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Substantial revision:** The bracketed positioning structure is actionable, but its example says only “an AI workspace could reduce interface switching”. It deliberately avoids overclaiming yet could describe any workspace. Three education opportunities are suggested without a worked evidence-to-opportunity decision. The lesson lacks explicit objectives and a direct product source.

**Factual status / verification:** Interpretive positioning, not confirmed product results; audience/benefit proof V06.

#### session-03/module-02/lesson-3.4 — Prepare and review D01

**Inventory:** position 2 within module 2 of collection 3; [source at line 8](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-03/02-d01-positioning-brief.md#L8).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../deliverables/01-product-positioning/brief.md`.

**Assessment — Substantial revision:** D01's one-to-two-page requirements are clear and linked to the workspace; observed friction may explicitly be missing. The rubric mostly checks evidence labels rather than whether the product explanation is correct or intelligible. No annotated partial brief shows what a defensible clause looks like; the shared exercise asks self-review without feedback anchors.

**Factual status / verification:** Internal deliverable acceptance is repository governance, not external product evidence.

### session-04 / module-01 — Explain complex technology

Collection: **Flagship technical explainer**; manifest sequence **4.1**. Module study estimate **55 min**, collection estimate **120 min**. Manifest: [session-04/session.json](../../learning/session-04/session.json). Module source: [01-explain-complex-technology.md](../../learning/session-04/01-explain-complex-technology.md).

**Existing prerequisite/objective context:** Complete foundational research and an initial audience choice. Allow 55 minutes. Explain one technical concept accurately without losing a non-specialist.

**Shared exercise and assessment context:** `session-04/module-01/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Explain ACP using one metaphor, then identify where the metaphor fails.
2. Decompose a hypothetical claim about model subscriptions into independent evidence requirements.
3. Rewrite a feature-heavy paragraph as a problem-first explanation.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 4.1 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | 3 | 4 | 4 | Minor improvements |
| 4.2 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Minor improvements |

#### session-04/module-01/lesson-4.1 — Write for the reader's mental model

**Inventory:** position 1 within module 1 of collection 4; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-04/01-explain-complex-technology.md#L3).

**Existing learning objectives:** Complete foundational research and an initial audience choice. Allow 55 minutes. Explain one technical concept accurately without losing a non-specialist.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** The front-desk/specialist metaphor explicitly states where it fails, and the problem-to-mechanism structure is useful for educational communication. It promises a “worked example” in its structure but provides no complete paragraph that executes that structure for Thunderbolt. Exercise 3 asks rewriting a feature-heavy paragraph without supplying one.

**Factual status / verification:** Protocol role broadly supported O02; no billing/performance conclusion claimed.

#### session-04/module-01/lesson-4.2 — Make technical claims auditable

**Inventory:** position 2 within module 1 of collection 4; [source at line 12](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-04/01-explain-complex-technology.md#L12).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://agentclientprotocol.com/get-started/introduction](https://agentclientprotocol.com/get-started/introduction); `../../research/claim-register.md`; `../../research/testing-log.md`.

**Assessment — Minor improvements:** Decomposing “existing subscription and saves tokens” into protocol, billing and performance evidence is a strong counterexample. The claim register and testing log are linked. Missing: a filled row demonstrating exact evidence, a version conflict and a narrowed final claim. This is a local scaffolding gap rather than a need to replace the argument.

**Factual status / verification:** O13 supports general protocol scope; allowance/performance remain V04/V06.

### session-04 / module-02 — Draft and review the flagship article

Collection: **Flagship technical explainer**; manifest sequence **4.2**. Module study estimate **65 min**, collection estimate **120 min**. Manifest: [session-04/session.json](../../learning/session-04/session.json). Module source: [02-draft-and-review-the-flagship-article.md](../../learning/session-04/02-draft-and-review-the-flagship-article.md).

**Existing prerequisite/objective context:** Develop a sourced 700–1,000-word explainer, with A01 as an evidence-dependent option.

**Shared exercise and assessment context:** `session-04/module-02/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Select an article topic and justify it using available evidence.
2. Write a six-part outline with a source or test attached to every product claim.
3. Draft your own article and identify two edits after a teach-back review.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 4.3 | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 3 | 4 | 3 | Substantial revision |
| 4.4 | 4 | 3 | 4 | 3 | 4 | 3 | 3 | 3 | 4 | 3 | Substantial revision |

#### session-04/module-02/lesson-4.3 — Choose A01 only if the evidence supports it

**Inventory:** position 1 within module 2 of collection 4; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-04/02-draft-and-review-the-flagship-article.md#L3).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 65 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../deliverables/02-technical-writing/article-ideas.md`; `../../assets/diagrams/billing.svg`.

**Assessment — Substantial revision:** The A01 topic has explicit fallback topics and a route/evidence outline. It still assumes Session 2 produced enough billing evidence, and conceptual billing.svg cannot resolve eligibility. The link leads to an article backlog rather than a consolidated verified conclusion. A beginner needs a bounded topic-selection example after a blocked test.

**Factual status / verification:** No subscription assertion to classify as false; specific auth/billing V04.

#### session-04/module-02/lesson-4.4 — Produce your own 700–1,000-word draft

**Inventory:** position 2 within module 2 of collection 4; [source at line 9](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-04/02-draft-and-review-the-flagship-article.md#L9).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 65 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../deliverables/02-technical-writing/explainer.md`.

**Assessment — Substantial revision:** Word allocation and read-aloud/teach-back are practical writing tools. The lesson gives no Thunderbolt explanation to diagnose, nor a concrete reader misunderstanding and resulting edit. A 700–1,000-word output is a portfolio task; it does not independently establish product understanding. The instructor must supply most feedback.

**Factual status / verification:** Internal writing advice; no external factual error identified.

### session-05 / module-01 — Design reproducible instructions

Collection: **Getting-started guide**; manifest sequence **5.1**. Module study estimate **50 min**, collection estimate **105 min**. Manifest: [session-05/session.json](../../learning/session-05/session.json). Module source: [01-design-reproducible-instructions.md](../../learning/session-05/01-design-reproducible-instructions.md).

**Existing prerequisite/objective context:** Use your Session 2 testing log. Allow 50 minutes. Write instructions that another person can reproduce without guessing.

**Shared exercise and assessment context:** `session-05/module-01/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Specify target reader, prerequisites and one observable outcome.
2. Write three sequential steps with expected results using a tested or explicitly untested route.
3. Build a troubleshooting entry for a failed model connection.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 5.1 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | 3 | 4 | 4 | Minor improvements |
| 5.2 | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 3 | 4 | 3 | Substantial revision |

#### session-05/module-01/lesson-5.1 — Start from an observable outcome

**Inventory:** position 1 within module 1 of collection 5; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-05/01-design-reproducible-instructions.md#L3).

**Existing learning objectives:** Use your Session 2 testing log. Allow 50 minutes. Write instructions that another person can reproduce without guessing.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 50 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** Tutorial/reference/explainer are differentiated and prerequisites include OS, version, route, permissions and cost. The example explicitly refuses to invent labels. However its quoted model-setting instruction is a placeholder, not a reproducible step, and no complete three-step sample connects action to expected result.

**Factual status / verification:** Tested labels and workflow require V01; no unperformed test asserted.

#### session-05/module-01/lesson-5.2 — Troubleshoot with a decision path

**Inventory:** position 2 within module 1 of collection 5; [source at line 10](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-05/01-design-reproducible-instructions.md#L10).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 50 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Substantial revision:** Symptom/observation/action/stop is a useful diagnostic frame, but the lesson never actually fills that frame. Sign-in, route and missing-tool errors receive one sentence each; readers must research the corrective action themselves. Screenshot/clean-state guidance is sensible but consumes space without demonstrating one diagnosis.

**Factual status / verification:** Operational remedies need version-specific V01/V03 evidence.

### session-05 / module-02 — Verify and package D02

Collection: **Getting-started guide**; manifest sequence **5.2**. Module study estimate **55 min**, collection estimate **105 min**. Manifest: [session-05/session.json](../../learning/session-05/session.json). Module source: [02-verify-and-package-d02.md](../../learning/session-05/02-verify-and-package-d02.md).

**Existing prerequisite/objective context:** Convert tested actions into reproducible instructions and finish D02.

**Shared exercise and assessment context:** `session-05/module-02/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Run your guide literally, or record why a clean run is blocked.
2. Find two assumptions that would confuse a new reader and revise them.
3. Evaluate the explainer and guide against D02; list remaining evidence gaps.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 5.3 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 3 | 4 | 3 | Minor improvements |
| 5.4 | 4 | 3 | 4 | 3 | 4 | 3 | 3 | 3 | 4 | 3 | Substantial revision |

#### session-05/module-02/lesson-5.3 — Perform a clean-run review

**Inventory:** position 1 within module 2 of collection 5; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-05/02-verify-and-package-d02.md#L3).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../deliverables/02-technical-writing/getting-started.md`.

**Assessment — Minor improvements:** Literal clean-run review, recording deviations and admitting absent independent usability testing are sound. There is no sample deviation log or example showing when to narrow a guide. This is reusable editorial practice rather than Thunderbolt instruction; the shared exercise can apply it once a real guide exists.

**Factual status / verification:** No product behavior asserted; actual clean run remains owner work V01/V06.

#### session-05/module-02/lesson-5.4 — D02 acceptance and maintenance

**Inventory:** position 2 within module 2 of collection 5; [source at line 8](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-05/02-verify-and-package-d02.md#L8).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../ROADMAP.md`.

**Assessment — Substantial revision:** Maintenance triggers include provider terms and setting changes rather than blindly updating every release. D02 acceptance largely repeats roadmap requirements and “sources, test IDs, versions, limitations”. The proposed revision-log fields have no populated example or explanation of which release change invalidates a particular instruction.

**Factual status / verification:** Internal acceptance/maintenance guidance; release applicability V01.

### session-06 / module-01 — Messaging and value

Collection: **Product marketing campaign**; manifest sequence **6.1**. Module study estimate **55 min**, collection estimate **120 min**. Manifest: [session-06/session.json](../../learning/session-06/session.json). Module source: [01-messaging-and-value.md](../../learning/session-06/01-messaging-and-value.md).

**Existing prerequisite/objective context:** Prerequisites: D01 research and relevant test evidence. Allow 55 minutes. Develop one message for one audience.

**Shared exercise and assessment context:** `session-06/module-01/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Choose one audience, one pain and one verified mechanism.
2. Draft three headline/subheadline pairs and justify your preferred pair.
3. Choose a CTA and explain why it matches the audience's current decision.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 6.1 | 4 | 4 | 4 | 4 | 5 | 4 | 3 | 3 | 4 | 4 | Minor improvements |
| 6.2 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 3 | 4 | 3 | Minor improvements |

#### session-06/module-01/lesson-6.1 — Move from feature to benefit to proof

**Inventory:** position 1 within module 1 of collection 6; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-06/01-messaging-and-value.md#L3).

**Existing learning objectives:** Prerequisites: D01 research and relevant test evidence. Allow 55 minutes. Develop one message for one audience.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** Compatible agent access → fewer switches → counted switches is a concrete falsifiable chain, and objections avoid free-inference/privacy overclaims. It never completes that chain with a hypothetical measured comparison and a defensible message. Session 1.8 already teaches feature/benefit/proof, so this should demonstrate transfer rather than repeat definitions.

**Factual status / verification:** Benefit is explicitly hypothetical; product outcome V06.

#### session-06/module-01/lesson-6.2 — Write a headline, subheadline and CTA

**Inventory:** position 2 within module 1 of collection 6; [source at line 11](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-06/01-messaging-and-value.md#L11).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** “Revolutionize everything with unlimited AI” versus “Evaluate compatible AI routes in one workspace” is an effective contrast. The improved version lacks the promised actual condition/source, and no worked headline/subheadline/CTA trio links a particular Thunderbolt route to a reader decision. Useful communication support, limited new product teaching.

**Factual status / verification:** No unlimited-use claim endorsed; supported route conditions O02/V03.

### session-06 / module-02 — Visual campaign and D03

Collection: **Product marketing campaign**; manifest sequence **6.2**. Module study estimate **65 min**, collection estimate **120 min**. Manifest: [session-06/session.json](../../learning/session-06/session.json). Module source: [02-visual-campaign-and-d03.md](../../learning/session-06/02-visual-campaign-and-d03.md).

**Existing prerequisite/objective context:** Design the sequence before making artwork. A single graphic should communicate one relationship or comparison. A carousel of three to five slides can use a sequence: problem → mechanism → synthetic use case → limitation/proof → next step.

**Shared exercise and assessment context:** `session-06/module-02/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Storyboard a 3–5 slide sequence, including a limitation and CTA.
2. Create your own graphic and test it at a narrow phone viewport.
3. Review D03 for proof, accessibility, independent identity and message consistency.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 6.3 | 4 | 3 | 4 | 3 | 4 | 3 | 3 | 3 | 4 | 3 | Substantial revision |
| 6.4 | 4 | 3 | 4 | 3 | 4 | 3 | 3 | 3 | 4 | 3 | Substantial revision |

#### session-06/module-02/lesson-6.3 — Plan a graphic and carousel

**Inventory:** position 1 within module 2 of collection 6; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-06/02-visual-campaign-and-d03.md#L3).

**Existing learning objectives:** Design the sequence before making artwork. A single graphic should communicate one relationship or comparison. A carousel of three to five slides can use a sequence: problem → mechanism → synthetic use case → limitation/proof → next step.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 65 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Substantial revision:** The problem→mechanism→use-case→proof sequence and phone-size check are appropriate. “Strong hierarchy”, “readable” and “high-contrast” are directives without an annotated slide or legibility comparison. It asks for artwork before showing how one accurate Thunderbolt relationship translates to a visual.

**Factual status / verification:** General visual pedagogy; no product fact to verify.

#### session-06/module-02/lesson-6.4 — Review D03 with a proof checklist

**Inventory:** position 2 within module 2 of collection 6; [source at line 9](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-06/02-visual-campaign-and-d03.md#L9).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 65 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../deliverables/03-marketing-campaign/campaign-brief.md`; `../../deliverables/03-marketing-campaign/product-overview.md`.

**Assessment — Substantial revision:** D03 includes reader recall, proof links and a ban on invented campaign performance. It repeats the deliverable checklist without a sample failed claim or a demonstrated visual review. The learner creates a full campaign while everyday product usage may still be blocked from Session 2.

**Factual status / verification:** Internal acceptance only; no campaign results established.

### session-07 / module-01 — Audience-specific educational content

Collection: **Social strategy and community engagement**; manifest sequence **7.1**. Module study estimate **50 min**, collection estimate **105 min**. Manifest: [session-07/session.json](../../learning/session-07/session.json). Module source: [01-audience-specific-educational-content.md](../../learning/session-07/01-audience-specific-educational-content.md).

**Existing prerequisite/objective context:** Prerequisites: Session 3 audience evidence and Session 6 message. Allow 50 minutes. Select LinkedIn and one other relevant channel based on actual audience evidence.

**Shared exercise and assessment context:** `session-07/module-01/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Choose a second platform and explain the evidence behind your choice.
2. Draft a private educational post for a technical and a non-technical audience.
3. Write a response to a fictional user who reports a missing integration.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 7.1 | 4 | 3 | 4 | 2 | 4 | 3 | 3 | 3 | 4 | 2 | Substantial revision |
| 7.2 | 4 | 3 | 4 | 3 | 4 | 4 | 3 | 3 | 4 | 3 | Minor improvements |

#### session-07/module-01/lesson-7.1 — Choose a platform by audience behavior

**Inventory:** position 1 within module 1 of collection 7; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-07/01-audience-specific-educational-content.md#L3).

**Existing learning objectives:** Prerequisites: Session 3 audience evidence and Session 6 message. Allow 50 minutes. Select LinkedIn and one other relevant channel based on actual audience evidence.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 50 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Substantial revision:** It usefully distinguishes professional workflow explanations from developer reproduction steps. Choosing “LinkedIn and one other” is inherited portfolio scope, not a product-learning dependency. There is no concrete Thunderbolt question/discussion or evidence-to-platform example; the explanation could be reused for any software community.

**Factual status / verification:** Audience/platform inference remains V06; no community sampling performed by auditor.

#### session-07/module-01/lesson-7.2 — Draft a content calendar and responsible replies

**Inventory:** position 2 within module 1 of collection 7; [source at line 10](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-07/01-audience-specific-educational-content.md#L10).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 50 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** The two-week calendar fields and version/redacted-error support guidance are clear. The text never models a response to the missing-integration scenario used in the exercise or shows how to avoid promising a fix. The calendar and publication caveats repeat earlier communication material.

**Factual status / verification:** General support reasoning; actual product limitation would require V03.

### session-07 / module-02 — Measurement and D04

Collection: **Social strategy and community engagement**; manifest sequence **7.2**. Module study estimate **55 min**, collection estimate **105 min**. Manifest: [session-07/session.json](../../learning/session-07/session.json). Module source: [02-measurement-and-d04.md](../../learning/session-07/02-measurement-and-d04.md).

**Existing prerequisite/objective context:** Prepare a private two-week plan, five sample posts and meaningful measures for D04.

**Shared exercise and assessment context:** `session-07/module-02/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Define two meaningful metrics, including numerator, denominator and measurement window.
2. Draft five post concepts and place them in your proposed two-week calendar.
3. Review D04 and identify an unsupported assertion or ambiguous metric to fix.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 7.3 | 4 | 4 | 4 | 2 | 5 | 4 | 3 | 3 | 4 | 3 | Minor improvements |
| 7.4 | 4 | 3 | 4 | 2 | 4 | 3 | 3 | 3 | 4 | 2 | Substantial revision |

#### session-07/module-02/lesson-7.3 — Define meaningful metrics

**Inventory:** position 1 within module 2 of collection 7; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-07/02-measurement-and-d04.md#L3).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** 80 visitors and 12 clicks correctly produce 15%, with the denominator and sample limitation explicit. It distinguishes exposure, action and activation. But “qualified comment” and activation remain undefined for a Thunderbolt learning task; the exercise gives no data to distinguish comprehension from mere clicking.

**Factual status / verification:** Arithmetic confirmed; no actual analytics or adoption claim.

#### session-07/module-02/lesson-7.4 — Prepare D04

**Inventory:** position 2 within module 2 of collection 7; [source at line 8](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-07/02-measurement-and-d04.md#L8).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../deliverables/04-social-community/content-calendar.md`; `../../deliverables/04-social-community/engagement-plan.md`; `../../deliverables/04-social-community/sample-posts.md`.

**Assessment — Substantial revision:** The question “Would a reader learn something even if they never try the product?” is valuable. Most of the lesson restates D04's five posts/calendar/replies/metrics, without showing a useful Thunderbolt post or a corrected misleading one. Prioritize later; this is packaging support rather than missing product foundations.

**Factual status / verification:** Internal deliverable guidance; no external result asserted.

### session-08 / module-01 — Workflow discovery and decomposition

Collection: **Real-world product workflows**; manifest sequence **8.1**. Module study estimate **55 min**, collection estimate **120 min**. Manifest: [session-08/session.json](../../learning/session-08/session.json). Module source: [01-workflow-discovery-and-decomposition.md](../../learning/session-08/01-workflow-discovery-and-decomposition.md).

**Existing prerequisite/objective context:** Prerequisites: Session 2 test evidence and audience definition. Allow 55 minutes. Define a task, inputs, steps, expected output, human review and failure handling.

**Shared exercise and assessment context:** `session-08/module-01/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Map a fictional ERP task and identify which steps should be deterministic.
2. Choose a verified execution route or explain why a simpler one is needed.
3. Define a baseline and an acceptance test for the same synthetic input.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 8.1 | 4 | 4 | 4 | 4 | 5 | 4 | 3 | 3 | 4 | 4 | Minor improvements |
| 8.2 | 4 | 4 | 4 | 4 | 5 | 4 | 3 | 3 | 4 | 4 | Minor improvements |

#### session-08/module-01/lesson-8.1 — Map a business task before selecting technology

**Inventory:** position 1 within module 1 of collection 8; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-08/01-workflow-discovery-and-decomposition.md#L3).

**Existing learning objectives:** Prerequisites: Session 2 test evidence and audience definition. Allow 55 minutes. Define a task, inputs, steps, expected output, human review and failure handling.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../assets/diagrams/workflow-review.svg`.

**Assessment — Minor improvements:** The warehouse task separates validation/arithmetic from narrative judgment and the diagram is explicitly generic. “Select only capabilities proven in Session 2” is sensible but cannot bridge a blocked setup. No completed process map identifies which exact Thunderbolt feature handles a particular step or what remains manual.

**Factual status / verification:** Workflow is synthetic; supported execution route V01/V03.

#### session-08/module-01/lesson-8.2 — Establish a fair baseline and repeatable experiment

**Inventory:** position 2 within module 1 of collection 8; [source at line 11](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-08/01-workflow-discovery-and-decomposition.md#L11).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** Fixed data, identical inputs, review cost and order effects make this stronger than a generic productivity claim. It repeats the exact Session 2 three-row fixture without a more demanding case or a filled baseline/candidate observation. A missing SKU or inconsistent count would better test transfer in a later revision.

**Factual status / verification:** Expected differences -2/0/+1 confirmed; real timings V06.

### session-08 / module-02 — Demonstration storytelling and D05

Collection: **Real-world product workflows**; manifest sequence **8.2**. Module study estimate **65 min**, collection estimate **120 min**. Manifest: [session-08/session.json](../../learning/session-08/session.json). Module source: [02-demonstration-storytelling-and-d05.md](../../learning/session-08/02-demonstration-storytelling-and-d05.md).

**Existing prerequisite/objective context:** Plan, test and narrate a repeatable synthetic workflow for D05.

**Shared exercise and assessment context:** `session-08/module-02/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Write your own demo storyboard with proof and limitations.
2. Record actual baseline and candidate observations, or explain the testing blocker.
3. Self-review D05 and identify one claim the demo cannot establish.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 8.3 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 3 | 4 | 3 | Minor improvements |
| 8.4 | 4 | 3 | 4 | 3 | 4 | 3 | 3 | 3 | 4 | 3 | Substantial revision |

#### session-08/module-02/lesson-8.3 — Design a two-to-four-minute demonstration

**Inventory:** position 1 within module 2 of collection 8; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-08/02-demonstration-storytelling-and-d05.md#L3).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 65 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** The timing plan totals a plausible 160–190 seconds and requires showing actual verification and limitations. It lacks a sample frame/voiceover demonstrating how to narrate a failed or corrected result without hiding it. This teaches demonstration planning, not new application controls.

**Factual status / verification:** Timing arithmetic checked; no recorded demo or product execution claimed.

#### session-08/module-02/lesson-8.4 — Prepare D05 and evidence package

**Inventory:** position 2 within module 2 of collection 8; [source at line 8](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-08/02-demonstration-storytelling-and-d05.md#L8).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 65 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../deliverables/05-product-demo/README.md`; `../../deliverables/05-product-demo/video-script.md`.

**Assessment — Substantial revision:** The evidence package specifies fixture, expected/actual output, environment and limitations, and a blocked D05 remains incomplete. It restates several earlier test-log checklists and offers no connected example of a log entry supporting one sentence in the demo. Private account dependence is flagged without showing a reproducible substitute.

**Factual status / verification:** Internal acceptance; owner runtime evidence V01/V03/V06 remains required.

### session-09 / module-01 — Evidence-backed case studies

Collection: **Professional portfolio development**; manifest sequence **9.1**. Module study estimate **55 min**, collection estimate **120 min**. Manifest: [session-09/session.json](../../learning/session-09/session.json). Module source: [01-evidence-backed-case-studies.md](../../learning/session-09/01-evidence-backed-case-studies.md).

**Existing prerequisite/objective context:** Prerequisites: work on D01–D05; unfinished items stay labeled. Allow 55 minutes. Explain context, decision, evidence, result and limitation.

**Shared exercise and assessment context:** `session-09/module-01/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Outline a case study for one completed or in-progress deliverable.
2. Explain what you personally contributed and how AI assisted.
3. Identify two privacy checks you would run before sharing any portfolio.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 9.1 | 4 | 3 | 4 | 3 | 4 | 3 | 3 | 3 | 4 | 3 | Minor improvements |
| 9.2 | 4 | 3 | 4 | 2 | 4 | 3 | 3 | 3 | 4 | 2 | Substantial revision |

#### session-09/module-01/lesson-9.1 — Show your contribution, not just the artifact

**Inventory:** position 1 within module 1 of collection 9; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-09/01-evidence-backed-case-studies.md#L3).

**Existing learning objectives:** Prerequisites: work on D01–D05; unfinished items stay labeled. Allow 55 minutes. Explain context, decision, evidence, result and limitation.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** The contribution/AI-assistance distinction supports the owner's ability to explain work personally. “Context, decision, evidence, result” remains a list: there is no annotated miniature Thunderbolt case study or a contrast between artifact and contribution. Optional D06 references add distraction for the current product-only goal.

**Factual status / verification:** No product result asserted; personal contribution must remain owner-confirmed.

#### session-09/module-01/lesson-9.2 — Plan a private portfolio experience

**Inventory:** position 2 within module 1 of collection 9; [source at line 10](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-09/01-evidence-backed-case-studies.md#L10).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** `../../portfolio/README.md`.

**Assessment — Substantial revision:** Authentication versus unlisted URLs is a sound distinction and the privacy checks are concrete categories. Site structure, keyboard/contrast/mobile checks and static-hosting advice are portfolio construction rather than product learning. No example demonstrates how to present a Thunderbolt data-flow claim clearly. Defer improvement priority.

**Factual status / verification:** No hosting verification performed; portfolio deployment excluded from this checkpoint.

### session-09 / module-02 — Contribution plan and self-assessment

Collection: **Professional portfolio development**; manifest sequence **9.2**. Module study estimate **65 min**, collection estimate **120 min**. Manifest: [session-09/session.json](../../learning/session-09/session.json). Module source: [02-contribution-plan-and-self-assessment.md](../../learning/session-09/02-contribution-plan-and-self-assessment.md).

**Existing prerequisite/objective context:** Organize personally completed D01–D05 and prepare a credible contribution plan.

**Shared exercise and assessment context:** `session-09/module-02/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Draft three proposed outcomes per 30/60/90-day period with dependencies.
2. Use the rubric to assess your actual materials; justify each score.
3. Identify one improvement to make before presenting, and one task to defer.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 9.3 | 4 | 3 | 4 | 2 | 3 | 3 | 3 | 3 | 4 | 2 | Substantial revision |
| 9.4 | 4 | 3 | 4 | 3 | 4 | 3 | 3 | 3 | 4 | 3 | Substantial revision |

#### session-09/module-02/lesson-9.3 — Create a credible 30/60/90-day plan

**Inventory:** position 1 within module 2 of collection 9; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-09/02-contribution-plan-and-self-assessment.md#L3).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 65 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Substantial revision:** The 30/60/90 periods include approvals and uncertainty instead of guaranteed growth. They remain generic learn/deliver/measure stages with no Thunderbolt knowledge dependency or concrete education gap. This is professional planning support and should not occupy early product-mastery time.

**Factual status / verification:** Proposed plan, not an employment agreement or verified outcome.

#### session-09/module-02/lesson-9.4 — Review the portfolio as a reviewer would

**Inventory:** position 2 within module 2 of collection 9; [source at line 8](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-09/02-contribution-plan-and-self-assessment.md#L8).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 65 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Substantial revision:** Weights sum to 100% and the no-material-error gate is sound. “Rate each 1–5 based on evidence” supplies no worked scoring example or calibration, so a beginner can complete a number without knowing whether an explanation is accurate. The rubric also measures marketing/presentation, not product mastery alone.

**Factual status / verification:** Internal rubric arithmetic confirmed; not an employer assessment.

### session-10 / module-01 — Presentation and professional discussion

Collection: **Professional presentation and contract discussion**; manifest sequence **10.1**. Module study estimate **50 min**, collection estimate **105 min**. Manifest: [session-10/session.json](../../learning/session-10/session.json). Module source: [01-presentation-and-professional-discussion.md](../../learning/session-10/01-presentation-and-professional-discussion.md).

**Existing prerequisite/objective context:** Prerequisites: portfolio materials and honest status review. Allow 50 minutes. Explain value, evidence and proposed scope concisely.

**Shared exercise and assessment context:** `session-10/module-01/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Practice a five-minute presentation and identify the least clear section.
2. Answer a fictional objection about privacy without exaggerating.
3. Write five questions you would ask about a potential paid scope.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 10.1 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 3 | 4 | 3 | Minor improvements |
| 10.2 | 4 | 3 | 4 | 2 | 3 | 3 | 3 | 3 | 4 | 2 | Substantial revision |

#### session-10/module-01/lesson-10.1 — Structure a five-minute presentation

**Inventory:** position 1 within module 1 of collection 10; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-10/01-presentation-and-professional-discussion.md#L3).

**Existing learning objectives:** Prerequisites: portfolio materials and honest status review. Allow 50 minutes. Explain value, evidence and proposed scope concisely.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 50 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** 30+60+90+60+60 seconds equals five minutes and objection handling explicitly permits uncertainty. It provides a presentation outline but no example of a concise product explanation that survives a follow-up. Prerequisites depend on portfolio readiness, which is later than the requested immediate learning goal.

**Factual status / verification:** Planning estimates checked; no presentation completed.

#### session-10/module-01/lesson-10.2 — Discuss potential professional responsibilities

**Inventory:** position 2 within module 1 of collection 10; [source at line 10](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-10/01-presentation-and-professional-discussion.md#L10).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 50 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Substantial revision:** Responsibilities, IP, approvals and measurement are sensible discussion prompts and no offer is assumed. This lesson teaches a potential contract conversation rather than Thunderbolt; its automation-background advice is personalized but not product-specific instruction. Retain in the inventory, defer any improvement under this product-learning priority.

**Factual status / verification:** No legal/employment conclusion made or investigated.

### session-10 / module-02 — Cumulative knowledge assessment

Collection: **Professional presentation and contract discussion**; manifest sequence **10.2**. Module study estimate **55 min**, collection estimate **105 min**. Manifest: [session-10/session.json](../../learning/session-10/session.json). Module source: [02-cumulative-knowledge-assessment.md](../../learning/session-10/02-cumulative-knowledge-assessment.md).

**Existing prerequisite/objective context:** 55 minutes including assessment. No new product claims are introduced here. Retrieve concepts without rereading first; then consult sources to correct errors.

**Shared exercise and assessment context:** `session-10/module-02/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Explain workspace, harness, model, provider, MCP, ACP and skill using one fictional workflow.
2. Trace data and permission boundaries for a cloud model, local model and external agent.
3. Describe the evidence required to claim subscription compatibility and measurable time savings.
4. Design a reproducible test including expected output, failure path and evidence record.
5. Give an audience-specific positioning sentence, a tutorial objective and a campaign CTA without unsupported claims.
6. Explain your D01–D05 status, limitations and proposed 30/60/90-day contribution plan.
7. Describe the difference between official roadmap work and independent innovation proposals.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 10.3 | 4 | 4 | 4 | 4 | 5 | 4 | 3 | 3 | 4 | 4 | Minor improvements |
| 10.4 | 4 | 4 | 4 | 3 | 4 | 3 | 4 | 3 | 4 | 3 | Minor improvements |

#### session-10/module-02/lesson-10.3 — Integrate technical and business reasoning

**Inventory:** position 1 within module 2 of collection 10; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-10/02-cumulative-knowledge-assessment.md#L3).

**Existing learning objectives:** 55 minutes including assessment. No new product claims are introduced here. Retrieve concepts without rereading first; then consult sources to correct errors.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** The inventory-exceptions scenario integrates deterministic logic, routing, permissions and disclosure, which makes it a useful cumulative transfer task. It then asks for five communication outputs without staged assessment. No supplied evidence packet lets the learner test whether the same limitations survive each output.

**Factual status / verification:** Synthetic scenario; no new product claims as lesson states.

#### session-10/module-02/lesson-10.4 — Review, remediate and prepare the handoff

**Inventory:** position 2 within module 2 of collection 10; [source at line 10](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/session-10/02-cumulative-knowledge-assessment.md#L10).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 55 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** none directly linked in its own body; module discussion, linked workspaces and shared research/instructor references provide indirect context. This is not equivalent to claim-level primary evidence.

**Assessment — Minor improvements:** The four 0–2 dimensions and correction regardless of total for privacy/billing errors provide genuine formative feedback. Remediation says “return to the relevant lesson” without an error-to-lesson map or model of partial versus accurate reasoning. D01–D05 and paid-scope discussion are a portfolio gate, not proof of product mastery.

**Factual status / verification:** Internal evaluation only; no owner completion inferred.

### track-b / module-01 — Source, licensing and architecture

Collection: **Optional Track B — Product innovation and engineering**; manifest sequence **11.1**. Module study estimate **70 min**, collection estimate **310 min**. Manifest: [track-b/session.json](../../learning/track-b/session.json). Module source: [01-source-licensing-and-architecture.md](../../learning/track-b/01-source-licensing-and-architecture.md).

**Existing prerequisite/objective context:** Optional Track B. 70 minutes for this module. Complete the foundation modules first; do not postpone D01–D05. Distinguish source availability, license obligations, build reproducibility and contribution etiquette.

**Shared exercise and assessment context:** `track-b/module-01/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Explain why open-source code does not make model inference or all integrations free.
2. Draw the documented frontend, local state, backend, sync and model boundaries; cite the upstream architecture map.
3. Identify the files and exact revision you would inspect before planning a feature.
4. Record the license and build prerequisites without actually deploying or modifying the upstream project.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 11.1 | 4 | 3 | 4 | 5 | 3 | 4 | 4 | 4 | 4 | 3 | Substantial revision |
| 11.2 | 4 | 3 | 4 | 5 | 3 | 4 | 4 | 4 | 4 | 3 | Substantial revision |

#### track-b/module-01/lesson-11.1 — Read an open-source project responsibly

**Inventory:** position 1 within module 1 of collection 11; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-b/01-source-licensing-and-architecture.md#L3).

**Existing learning objectives:** Optional Track B. 70 minutes for this module. Complete the foundation modules first; do not postpone D01–D05. Distinguish source availability, license obligations, build reproducibility and contribution etiquette.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 70 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://github.com/thunderbird/thunderbolt](https://github.com/thunderbird/thunderbolt).

**Assessment — Substantial revision:** It separates source/license/build/trademark rights and asks for an exact commit before implementation. But “inspect license, README, contribution conventions, lockfiles...” is a reading list, not a demonstrated source investigation. No pinned file excerpt or worked architecture notebook entry teaches a novice how to identify evidence. Seventy minutes covers two lessons and investigation.

**Factual status / verification:** MPL educational summary is bounded; exact license/dependency validation V07, not legal advice.

#### track-b/module-01/lesson-11.2 — Understand documented application boundaries

**Inventory:** position 2 within module 1 of collection 11; [source at line 11](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-b/01-source-licensing-and-architecture.md#L11).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 70 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/README.md](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/README.md); `../../assets/diagrams/upstream-boundaries.svg`.

**Assessment — Substantial revision:** React/Vite, Tauri, SQLite, Bun/Elysia, PostgreSQL and PowerSync are assigned roles and a diagram is provided. The actual request/storage paths are deferred to “record paths and actual symbols after checkout”; moving-main architecture is not tied to a reproducible source version. Prior knowledge of frontend/native shell/database is compressed into three sentences.

**Factual status / verification:** Source observations are dated, not runtime facts; stack and standalone discrepancies V01/V07.

### track-b / module-02 — Conversation runtime and context

Collection: **Optional Track B — Product innovation and engineering**; manifest sequence **11.2**. Module study estimate **65 min**, collection estimate **310 min**. Manifest: [track-b/session.json](../../learning/track-b/session.json). Module source: [02-conversation-runtime-and-context.md](../../learning/track-b/02-conversation-runtime-and-context.md).

**Existing prerequisite/objective context:** 65 minutes with exercises. Read the architecture map and [chat runtime](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/chat-runtime.md). Understand state identity, request lifecycle and context selection.

**Shared exercise and assessment context:** `track-b/module-02/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Distinguish persisted history, view state, request state and model context.
2. Describe how a stale streaming callback could write to the wrong pane and how to test against it.
3. Trace a built-in inference route versus an external agent route and identify where authorization belongs.
4. Specify the code evidence you need to verify actual conversation identity and context assembly.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 11.3 | 4 | 3 | 4 | 4 | 5 | 4 | 3 | 3 | 4 | 3 | Substantial revision |
| 11.4 | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 3 | 4 | 3 | Substantial revision |

#### track-b/module-02/lesson-11.3 — Trace a chat turn and state ownership

**Inventory:** position 1 within module 2 of collection 11; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-b/02-conversation-runtime-and-context.md#L3).

**Existing learning objectives:** 65 minutes with exercises. Read the architecture map and [chat runtime](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/chat-runtime.md). Understand state identity, request lifecycle and context selection.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 65 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/chat-runtime.md](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/chat-runtime.md).

**Assessment — Substantial revision:** Persisted conversation, view state, in-flight request and context are clearly separated. The A-generating/B-coding callback example is useful but its stated B-into-A direction is hard to reconcile with the usual A-callback/selected-B failure; no timeline disambiguates it. “Trace ... in the code” lists eight stages without a single actual symbol or completed trace.

**Factual status / verification:** Design invariants explicitly not current-product claims. Callback illustration ambiguous, not demonstrated product defect; V07.

#### track-b/module-02/lesson-11.4 — Compare provider abstractions, agents and tool lifecycles

**Inventory:** position 2 within module 2 of collection 11; [source at line 12](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-b/02-conversation-runtime-and-context.md#L12).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **1 min reading** (excludes exercise/source study). Module total: 65 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/connections](https://www.thunderbolt.io/docs/using/connections).

**Assessment — Substantial revision:** It correctly distinguishes adapter, ACP session and persisted chat, and proposes a cancellation isolation test. It supplies no actual Thunderbolt adapter path or captured session/tool lifecycle; authorization is something to locate rather than something taught through evidence. The closing “new layout” framing is innovation-oriented, so retain only its existing-runtime relevance in this audit.

**Factual status / verification:** Implementation/compatibility V03/V07. Hypothetical multi-chat test not executed.

### track-b / module-03 — Product requirements and split-screen prototype

Collection: **Optional Track B — Product innovation and engineering**; manifest sequence **11.3**. Module study estimate **75 min**, collection estimate **310 min**. Manifest: [track-b/session.json](../../learning/track-b/session.json). Module source: [03-product-requirements-and-split-screen-prototype.md](../../learning/track-b/03-product-requirements-and-split-screen-prototype.md).

**Excluded: proposed-feature engineering.** Only manifest/heading inventory established; lesson bodies, objectives and exercises were not individually evaluated. No finding or score is implied.

| Full stable ID | Existing title | Position | Source |
|---|---|---:|---|
| `track-b/module-03/lesson-11.5` | Translate workflow friction into a scoped requirement | 1 | [learning/track-b/03-product-requirements-and-split-screen-prototype.md](../../learning/track-b/03-product-requirements-and-split-screen-prototype.md) |
| `track-b/module-03/lesson-11.6` | Prototype the proposed split-pane experience | 2 | [learning/track-b/03-product-requirements-and-split-screen-prototype.md](../../learning/track-b/03-product-requirements-and-split-screen-prototype.md) |

### track-b / module-04 — Threading, validation and contribution

Collection: **Optional Track B — Product innovation and engineering**; manifest sequence **11.4**. Module study estimate **80 min**, collection estimate **310 min**. Manifest: [track-b/session.json](../../learning/track-b/session.json). Module source: [04-threading-validation-and-contribution.md](../../learning/track-b/04-threading-validation-and-contribution.md).

**Excluded: proposed-feature engineering.** Only manifest/heading inventory established; lesson bodies, objectives and exercises were not individually evaluated. No finding or score is implied.

| Full stable ID | Existing title | Position | Source |
|---|---|---:|---|
| `track-b/module-04/lesson-11.7` | Design explicit parent-child context boundaries | 1 | [learning/track-b/04-threading-validation-and-contribution.md](../../learning/track-b/04-threading-validation-and-contribution.md) |
| `track-b/module-04/lesson-11.8` | Test a fork and write optional D06 | 2 | [learning/track-b/04-threading-validation-and-contribution.md](../../learning/track-b/04-threading-validation-and-contribution.md) |

### track-b / module-05 — Reference library and glossary

Collection: **Optional Track B — Product innovation and engineering**; manifest sequence **11.5**. Module study estimate **20 min**, collection estimate **310 min**. Manifest: [track-b/session.json](../../learning/track-b/session.json). Module source: [05-reference-library-and-glossary.md](../../learning/track-b/05-reference-library-and-glossary.md).

**Existing prerequisite/objective context:** Study upstream architecture and plan independent improvements; no implementation. Includes a glossary for either track. Optional progress does not affect core completion.

**Shared exercise and assessment context:** `track-b/module-05/exercise-01` — Apply and explain. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Choose three terms you previously confused and explain them in your own words.
2. Identify a primary reference that could resolve one open product question.
3. Give one example of a general technology definition that is not itself evidence of a product capability.

Core and Track B share the instructor guide’s accuracy/reasoning/evidence/communication evaluation. Core instructor notes offer module-level reasoning criteria; they are not individual scored answer keys or evidence of learner completion.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 11.9 | 4 | 3 | 4 | 5 | 3 | 4 | 4 | 4 | 3 | 3 | Substantial revision |

#### track-b/module-05/lesson-11.9 — Technical vocabulary and curated references

**Inventory:** position 1 within module 5 of collection 11; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-b/05-reference-library-and-glossary.md#L3).

**Existing learning objectives:** no explicit lesson-level objective heading. Read the module context above; the prose/task should not be mistaken for a separately stated objective.

**Duration:** No independent lesson study duration recorded; it shares the module budget. Existing app estimate: **3 min reading** (excludes exercise/source study). Module total: 20 min.

**Exercise/assessment:** shared module exercise above; no separate inline scored question or answer key in this lesson.

**Supporting references in this lesson:** [https://www.thunderbolt.io/](https://www.thunderbolt.io/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/using/connections](https://www.thunderbolt.io/docs/using/connections); [https://www.thunderbolt.io/privacy/](https://www.thunderbolt.io/privacy/); [https://www.thunderbolt.io/roadmap/](https://www.thunderbolt.io/roadmap/); [https://github.com/thunderbird/thunderbolt](https://github.com/thunderbird/thunderbolt); [https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/README.md](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/README.md); [https://github.com/thunderbird/thunderbolt/releases](https://github.com/thunderbird/thunderbolt/releases); [https://agentclientprotocol.com/get-started/introduction](https://agentclientprotocol.com/get-started/introduction); [https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/index.mdx](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/index.mdx).

**Assessment — Substantial revision:** Twenty-seven definitions and primary links make a useful cross-track reference. There are no per-term product examples here, and the generic three-term self-explanation exercise cannot catch a specific misconception without instructor help. “Conversation state” includes transient state while 11.3 defines it as stored history/metadata and distinguishes request/view state: an internal terminology mismatch. The Word Bank is a richer parallel reference, not proof this lesson teaches those details.

**Factual status / verification:** Internal definition mismatch confirmed R02. Full 81-entry Word Bank fact-check remains V08; this audit sampled it, not every entry.

### track-c / module-01 — Start Here

Collection: **Track C — Documentation Deep Dive**; manifest sequence **12.1**. Module study estimate **50 min**, collection estimate **725 min**. Manifest: [track-c/session.json](../../learning/track-c/session.json). Module source: [01-start.md](../../learning/track-c/01-start.md).

**Existing prerequisite/objective context:** The lessons instruct reading the linked source and earlier foundations if unfamiliar; they do not supply a precise prerequisite-lesson list. README allows any order, despite technical dependencies.

**Shared exercise and assessment context:** `track-c/module-01/exercise-01` — Start Here comprehension. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. If the model changes but the workspace remains the same, which responsibilities remain with the workspace?
2. Why might a local database still contain readable information even if server-side data is encrypted?
3. What evidence would distinguish failed inference from failed authentication?

Inline Assessment/Knowledge check prompts remain inside each lesson. The module exercise repeats those questions and sometimes adds generic version/synthetic-demo questions. The assessment line under each lesson below reproduces the local prompt.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1.1 | 4 | 3 | 4 | 5 | 4 | 3 | 4 | 3 | 3 | 3 | Substantial revision |
| 1.2 | 4 | 3 | 4 | 5 | 4 | 4 | 4 | 3 | 3 | 3 | Substantial revision |
| 1.3 | 4 | 3 | 3 | 5 | 3 | 3 | 4 | 3 | 3 | 3 | Substantial revision |

#### track-c/module-01/lesson-1.1 — What is Thunderbolt?

**Inventory:** position 1 within module 1 of collection 12; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/01-start.md#L3).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Foundational = 15 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 50 min.

**Exercise/assessment:** shared module exercise above; inline prompt: If the model changes but the workspace remains the same, which responsibilities remain with the workspace?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); `../session-01/01-product-identity.md`.

**Assessment — Substantial revision:** The native-assistant/backend/inference distinctions are useful and official sources are named. Its two objectives (“Explain the concept...” and “Identify trust boundaries...”) are shared with unrelated deployment/admin topics rather than observable product outcomes. The four-box task has no completed diagram to compare. It duplicates core 1.1/1.4 without clarifying what extra understanding it adds.

**Factual status / verification:** Identity supported O01; backend-versus-standalone V01; no confirmed error.

#### track-c/module-01/lesson-1.2 — Cost, offline behavior and data boundaries

**Inventory:** position 2 within module 1 of collection 12; [source at line 21](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/01-start.md#L21).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Foundational = 15 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 50 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why might a local database still contain readable information even if server-side data is encrypted?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); `../session-01/04-privacy-independence.md`.

**Assessment — Substantial revision:** Licensing, infrastructure bills and inference are distinguished, with attachment/extracted-text caveats. The proposed three-column cost/network matrix has no completed row. Its assessment asks why local data may be readable, which is not explained in this lesson's cost/offline paragraph; the FAQ must supply the missing teaching. Broad objectives do not reveal that mismatch.

**Factual status / verification:** O05/O06 support bounded costs; local/sync interpretation V02, not universal offline operation.

#### track-c/module-01/lesson-1.3 — Diagnose the boundary before changing settings

**Inventory:** position 3 within module 1 of collection 12; [source at line 39](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/01-start.md#L39).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Intermediate = 20 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 50 min.

**Exercise/assessment:** shared module exercise above; inline prompt: What evidence would distinguish failed inference from failed authentication?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/troubleshooting/](https://www.thunderbolt.io/docs/troubleshooting/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); `../session-02/01-setup-and-model-routes.md`.

**Assessment — Substantial revision:** The fake “health passes, chat fails, other devices sync” case could teach diagnostic reasoning. However API/config/agent discovery and token-protected probes appear without definitions, endpoint examples or a worked interpretation. “Settings are read at server startup” is too broad for current imported provider connections; it needs a setting-specific qualification. The learner must infer a diagnosis from a paragraph.

**Factual status / verification:** Current settings exception documented O06/O07: see F01. No actual health probe run.

### track-c / module-02 — Using Thunderbolt

Collection: **Track C — Documentation Deep Dive**; manifest sequence **12.2**. Module study estimate **225 min**, collection estimate **725 min**. Manifest: [track-c/session.json](../../learning/track-c/session.json). Module source: [02-using.md](../../learning/track-c/02-using.md).

**Existing prerequisite/objective context:** The lessons instruct reading the linked source and earlier foundations if unfamiliar; they do not supply a precise prerequisite-lesson list. README allows any order, despite technical dependencies.

**Shared exercise and assessment context:** `track-c/module-02/exercise-01` — Using Thunderbolt comprehension. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Why is project membership insufficient evidence that an assistant read an earlier chat?
2. How would you distinguish a skill not being selected from a skill being selected but ignored?
3. Why would an MCP server configured for the native assistant not necessarily be available to an external ACP agent?
4. Why does successful synchronization not prove that a provider never received the prompt?
5. Why is changing a model different from switching the agent answering the conversation?
6. Which settings affect the built-in assistant only, and why might they not affect an external agent?
7. Why could switching an agent change the privacy boundary even when the chat interface looks unchanged?
8. Why can a model know a stored preference yet fail to recall a past discussion?
9. What is the difference between a search failing to match and the underlying record being absent?
10. Why might typed chat work while voice fails, even when both use the same selected chat model?
11. Why does a fresh cookie session not imply network anonymity?

Inline Assessment/Knowledge check prompts remain inside each lesson. The module exercise repeats those questions and sometimes adds generic version/synthetic-demo questions. The assessment line under each lesson below reproduces the local prompt.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 2.1 | 4 | 3 | 4 | 5 | 4 | 3 | 4 | 3 | 3 | 3 | Substantial revision |
| 2.2 | 4 | 3 | 4 | 5 | 4 | 4 | 4 | 4 | 3 | 4 | Substantial revision |
| 2.3 | 4 | 3 | 4 | 5 | 4 | 3 | 4 | 3 | 3 | 3 | Substantial revision |
| 2.4 | 4 | 3 | 4 | 5 | 4 | 4 | 4 | 3 | 3 | 3 | Substantial revision |
| 2.5 | 4 | 3 | 4 | 5 | 4 | 4 | 4 | 3 | 3 | 3 | Substantial revision |
| 2.6 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | 3 | 4 | Substantial revision |
| 2.7 | 4 | 3 | 4 | 5 | 4 | 4 | 4 | 3 | 3 | 3 | Substantial revision |
| 2.8 | 4 | 3 | 4 | 5 | 4 | 4 | 4 | 3 | 3 | 3 | Substantial revision |
| 2.9 | 4 | 3 | 4 | 5 | 4 | 4 | 4 | 4 | 3 | 4 | Substantial revision |
| 2.10 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 3 | 3 | 3 | Minor improvements |
| 2.11 | 4 | 3 | 4 | 5 | 4 | 3 | 4 | 3 | 3 | 3 | Substantial revision |

#### track-c/module-02/lesson-2.1 — Navigate the workspace by responsibility

**Inventory:** position 1 within module 2 of collection 12; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/02-using.md#L3).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Foundational = 15 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 225 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Which settings affect the built-in assistant only, and why might they not affect an external agent?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/](https://www.thunderbolt.io/docs/using/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../session-01/02-product-ecosystem.md`.

**Assessment — Substantial revision:** Conversations, projects, skills and connections are assigned responsibilities, including per-chat route selection. The fake order-entry exercise asks which surface fits each need but gives no UI tour or finished worked selection. It cites follow-ups rather than editing/regenerating without demonstrating the behavior or failure recovery. This should be an entry point, but is another compact reference summary.

**Factual status / verification:** No live Using-overview revalidation completed; current UI/follow-up behavior remains V01/V10. No confirmed factual error from lesson inspection.

#### track-c/module-02/lesson-2.2 — Chat context, attachments and model switching

**Inventory:** position 2 within module 2 of collection 12; [source at line 21](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/02-using.md#L21).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Foundational = 15 min; not a measured duration. Existing app estimate: **3 min reading** (excludes exercise/source study). Module total: 225 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why could switching an agent change the privacy boundary even when the chat interface looks unchanged?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/chat/](https://www.thunderbolt.io/docs/using/chat/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/internals/architecture/export-format.md](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/internals/architecture/export-format.md); [https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/using/import-chatgpt.md](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/using/import-chatgpt.md); [https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/src/lib/conversation-import/types.ts](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/src/lib/conversation-import/types.ts); `../track-b/02-conversation-runtime-and-context.md`.

**Assessment — Substantial revision:** This is richer than neighboring lessons: it separates attachment text extraction, OCR absence, ZIP v2 versus JSON v1, exports versus sync, and upstream-only import. That breadth overloads a foundational chat lesson before the reader has completed a first turn. The pretend scanned-PDF test has no expected preview or extraction fixture; branch selection/import vocabulary lacks preparation.

**Factual status / verification:** O12 corroborates device-local files/exports; pinned import/export source and installed behavior V09.

#### track-c/module-02/lesson-2.3 — Project instructions and cross-chat context

**Inventory:** position 3 within module 2 of collection 12; [source at line 45](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/02-using.md#L45).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Intermediate = 20 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 225 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why is project membership insufficient evidence that an assistant read an earlier chat?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/projects/](https://www.thunderbolt.io/docs/using/projects/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); `../track-b/02-conversation-runtime-and-context.md`.

**Assessment — Substantial revision:** Persistent instructions versus explicit keyword retrieval is a useful distinction, and the lesson rejects an imagined project file library. It asks comparing exact keyword searches with paraphrases but supplies neither a populated pair of chats nor expected hits. The “context boundary” phrasing omits account-memory/global-history exceptions, important to avoid teaching project isolation too broadly.

**Factual status / verification:** O11 documents exceptions: see F02 (incomplete scope, not a proven data leak); V10.

#### track-c/module-02/lesson-2.4 — Saved memory versus conversation retrieval

**Inventory:** position 4 within module 2 of collection 12; [source at line 63](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/02-using.md#L63).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Intermediate = 20 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 225 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why can a model know a stored preference yet fail to recall a past discussion?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/memory/](https://www.thunderbolt.io/docs/using/memory/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../track-b/02-conversation-runtime-and-context.md`.

**Assessment — Substantial revision:** Saved memory and keyword history retrieval are meaningfully distinguished and tool-less model limits are noted. “Settings are independent” does not name them or show enabled/disabled combinations. The metric-preference/order-number scenario is only a prompt to invent examples, with no worked memory text or expected retrieval evidence. Compaction is mentioned without explaining what is compacted.

**Factual status / verification:** Need current Memory page and installed state V10; no confirmed factual error.

#### track-c/module-02/lesson-2.5 — Reusable instructions and skill discovery

**Inventory:** position 5 within module 2 of collection 12; [source at line 81](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/02-using.md#L81).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Intermediate = 20 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 225 min.

**Exercise/assessment:** shared module exercise above; inline prompt: How would you distinguish a skill not being selected from a skill being selected but ignored?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/skills/](https://www.thunderbolt.io/docs/using/skills/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); `../session-01/03-core-technologies.md`.

**Assessment — Substantial revision:** Name/slug/description/instructions and lazy loading are real product distinctions, and the cycle-count skill is a relevant exercise. The lesson does not supply even one complete skill or show creation, token invocation or selected-versus-ignored evidence. Current Skills has tool-support and token-resolution conditions absent here; “not selected” cannot be diagnosed from this paragraph.

**Factual status / verification:** O03 supports named fields; invocation/tool-capability details need V03/V10.

#### track-c/module-02/lesson-2.6 — MCP tools versus ACP agents

**Inventory:** position 6 within module 2 of collection 12; [source at line 99](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/02-using.md#L99).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **5 min reading** (excludes exercise/source study). Module total: 225 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why would an MCP server configured for the native assistant not necessarily be available to an external ACP agent?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); `../../assets/diagrams/doc-mcp-acp.svg`; [https://modelcontextprotocol.io/specification/2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25); [https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/src/lib/mcp-transport.ts](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/src/lib/mcp-transport.ts); [https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/shared/agent-core/mcp-tools.ts](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/shared/agent-core/mcp-tools.ts); [https://agentclientprotocol.com/protocol/v1/overview](https://agentclientprotocol.com/protocol/v1/overview); [https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/src/acp/acp-adapter.ts](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/src/acp/acp-adapter.ts); `../session-04/01-explain-complex-technology.md`.

**Assessment — Substantial revision:** The added MCP lifecycle, transport factory/tool adapter and per-thread ACP session sections are substantive, source-pinned work, not merely the common template. The jump into JSON-RPC, schema conversion, iroh, resume/load/new and permission dispatch assumes protocol/networking knowledge. No complete request/result or denied-call trace connects those terms. The D02 task also says an inventory lookup “should” use MCP where necessity depends on the chosen route.

**Factual status / verification:** O02/O13 bound roles; pinned implementation observations not independently retested V03/V07. No confirmed protocol error.

#### track-c/module-02/lesson-2.7 — Local indexing and command discovery

**Inventory:** position 7 within module 2 of collection 12; [source at line 128](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/02-using.md#L128).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Foundational = 15 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 225 min.

**Exercise/assessment:** shared module exercise above; inline prompt: What is the difference between a search failing to match and the underlying record being absent?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/search/](https://www.thunderbolt.io/docs/using/search/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../track-b/02-conversation-runtime-and-context.md`.

**Assessment — Substantial revision:** Local index, title/body ranking, prefix/keyword rather than semantic search, and URL-secret risks are useful product details. The paper index asks for three chats but provides no actual indexed text, queries, ranking or expected result set. It does not demonstrate opening the command palette. The absent-record versus failed-match question is strong but unsupported by a worked example.

**Factual status / verification:** Current indexing/ranking/exclusions require V10; no factual error established.

#### track-c/module-02/lesson-2.8 — Speech-to-text, inference and text-to-speech

**Inventory:** position 8 within module 2 of collection 12; [source at line 146](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/02-using.md#L146).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Intermediate = 20 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 225 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why might typed chat work while voice fails, even when both use the same selected chat model?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/voice/](https://www.thunderbolt.io/docs/using/voice/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../session-02/02-integrations-and-evidence.md`.

**Assessment — Substantial revision:** STT, chat inference and TTS are separated with a useful typed-chat-versus-voice failure question. It does not show the microphone/empty-composer trigger, permission state, start/stop behavior or expected transcript. The backend-provider caveat is more operationally specific than the preceding explanation of how to use voice.

**Factual status / verification:** O14 supports pipeline/provider dependency; actual microphone, endpoint and platform V11.

#### track-c/module-02/lesson-2.9 — Device-first storage and synchronization

**Inventory:** position 9 within module 2 of collection 12; [source at line 164](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/02-using.md#L164).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 225 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why does successful synchronization not prove that a provider never received the prompt?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/using/apps-and-sync/](https://www.thunderbolt.io/docs/using/apps-and-sync/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); [https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/internals/architecture/e2e-encryption.md](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/internals/architecture/e2e-encryption.md); `../../assets/diagrams/doc-sync.svg`; `../session-01/04-privacy-independence.md`.

**Assessment — Substantial revision:** The source-pinned trust/sync section adds more depth than the one-paragraph template and correctly distinguishes replication from inference. Most-recent-change conflicts, device approval, device-only fields and recovery need a completed two-device example. Asking whether sync proves provider privacy repeats core 1.7 instead of assessing the proposed conflicting-title experiment.

**Factual status / verification:** O04/O08 support sync/boundary distinctions; conflict winners and release settings V02/V12.

#### track-c/module-02/lesson-2.10 — Embedded browser is a distinct trust boundary

**Inventory:** position 10 within module 2 of collection 12; [source at line 187](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/02-using.md#L187).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Intermediate = 20 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 225 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why does a fresh cookie session not imply network anonymity?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/features/webview/](https://www.thunderbolt.io/docs/features/webview/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../track-b/01-source-licensing-and-architecture.md`.

**Assessment — Minor improvements:** Experimental status, macOS-only testing, Windows availability uncertainty, no Linux panel and direct website traffic are usefully bounded. The fresh-cookie versus anonymity question tests an important misconception. It lacks a concrete opening/preference path and a pictured expected panel, so a short usage example would improve an otherwise focused explanation.

**Factual status / verification:** O15 confirms the lesson's platform/testing distinction; no actual panel test V11.

#### track-c/module-02/lesson-2.11 — Model, agent, skill and preference customization

**Inventory:** position 11 within module 2 of collection 12; [source at line 205](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/02-using.md#L205).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Intermediate = 20 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 225 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why is changing a model different from switching the agent answering the conversation?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); `../session-02/01-setup-and-model-routes.md`.

**Assessment — Substantial revision:** User model/agent/skill/connection/preference categories and local-key/proxy distinctions are valuable. The synthetic configuration sheet is requested but no row or settings path is supplied. “Some settings sync” leaves the exact user decision unresolved, and the primary source label is broad. This repeats several earlier route explanations without integrating them into a setup workflow.

**Factual status / verification:** O04/O06 support some boundaries; org-resource exceptions O16, V10/V12.

### track-c / module-03 — Deploy

Collection: **Track C — Documentation Deep Dive**; manifest sequence **12.3**. Module study estimate **250 min**, collection estimate **725 min**. Manifest: [track-c/session.json](../../learning/track-c/session.json). Module source: [03-deploy.md](../../learning/track-c/03-deploy.md).

**Existing prerequisite/objective context:** The lessons instruct reading the linked source and earlier foundations if unfamiliar; they do not supply a precise prerequisite-lesson list. README allows any order, despite technical dependencies.

**Shared exercise and assessment context:** `track-c/module-03/exercise-01` — Deploy comprehension. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Why does adding backend replicas not automatically make the database highly available?
2. Why would a working embedded database not establish that multi-device replication is available?
3. Identify one version-dependent claim and describe how to verify it without changing a production system.
4. Why is a successful local evaluation insufficient evidence of safe public access?
5. Why might blindly scaling a stateful identity or sync component cause problems rather than improve availability?
6. Why can changing a Fargate-specific variable fail to change an EKS deployment?
7. Why is removing sign-in a cost and abuse-control decision, not merely a user-interface choice?
8. Why might restarting the old container image after a migration leave the application broken?
9. Why would restoring only chat tables fail to restore readable encrypted history?
10. Why should a monitoring system avoid treating every non-200 response as the same outage?

Inline Assessment/Knowledge check prompts remain inside each lesson. The module exercise repeats those questions and sometimes adds generic version/synthetic-demo questions. The assessment line under each lesson below reproduces the local prompt.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 3.1 | 4 | 4 | 4 | 5 | 4 | 3 | 4 | 3 | 3 | 3 | Substantial revision |
| 3.2 | 4 | 3 | 3 | 5 | 3 | 2 | 4 | 3 | 3 | 2 | Complete rewrite |
| 3.3 | 4 | 3 | 4 | 5 | 4 | 3 | 4 | 3 | 3 | 3 | Substantial revision |
| 3.4 | 4 | 3 | 3 | 5 | 3 | 2 | 4 | 3 | 3 | 2 | Complete rewrite |
| 3.5 | 4 | 3 | 3 | 5 | 3 | 2 | 4 | 3 | 3 | 2 | Complete rewrite |
| 3.6 | 4 | 3 | 3 | 5 | 3 | 3 | 4 | 3 | 3 | 2 | Complete rewrite |
| 3.7 | 4 | 3 | 4 | 5 | 4 | 4 | 4 | 3 | 3 | 3 | Substantial revision |
| 3.8 | 4 | 3 | 4 | 5 | 4 | 3 | 4 | 3 | 3 | 3 | Substantial revision |
| 3.9 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 3 | 3 | 3 | Substantial revision |

#### track-c/module-03/lesson-3.1 — Choose a deployment topology

**Inventory:** position 1 within module 3 of collection 12; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/03-deploy.md#L3).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Intermediate = 20 min; not a measured duration. Existing app estimate: **3 min reading** (excludes exercise/source study). Module total: 250 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why does adding backend replicas not automatically make the database highly available?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/](https://www.thunderbolt.io/docs/self-hosting/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); `../../assets/diagrams/doc-deployment.svg`; `../track-b/01-source-licensing-and-architecture.md`.

**Assessment — Substantial revision:** The expanded service-boundary paragraph and private-admin diagram add genuine detail beyond the short topology introduction. The novice is still asked to compare Compose, Kubernetes and AWS before understanding host/container/replica/identity concepts; no filled five-person-team choice explains why one is sufficient. Its exercise asks database availability rather than whether the learner can explain the actual product deployment need.

**Factual status / verification:** O09 supports service separation; actual topology and selected runtime V01/V07.

#### track-c/module-03/lesson-3.2 — Infrastructure requirements and failure domains

**Inventory:** position 2 within module 3 of collection 12; [source at line 28](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/03-deploy.md#L28).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 250 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why would a working embedded database not establish that multi-device replication is available?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); `../track-b/01-source-licensing-and-architecture.md`.

**Assessment — Complete rewrite:** HTTPS, logical replication, PGlite, PowerSync bookkeeping, ingress and egress are compressed into one paragraph. The “TLS, DNS, storage, identity...” checklist contains no values, explanation or worked failure domain. A beginner cannot infer why embedded evaluation differs from full synchronization from this content. A generic “read the source” prerequisite substitutes for the missing infrastructure foundations.

**Factual status / verification:** Current requirements O09; PGlite mode/current release V01/V07. No confirmed false configuration value given.

#### track-c/module-03/lesson-3.3 — Single-host services and safe evaluation

**Inventory:** position 3 within module 3 of collection 12; [source at line 46](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/03-deploy.md#L46).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Intermediate = 20 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 250 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why is a successful local evaluation insufficient evidence of safe public access?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/docker-compose/](https://www.thunderbolt.io/docs/self-hosting/docker-compose/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../track-b/01-source-licensing-and-architecture.md`.

**Assessment — Substantial revision:** Six service containers, persistence and evaluation-default rotation are product-relevant. “Dependencies ... matter more than whether an individual container starts” does not teach a dependency chain or volume recovery. The paper map provides no input topology to annotate; successful-local versus safe-public access is an assessment of caution rather than Compose understanding.

**Factual status / verification:** Detailed Compose source/current default binding V07; no deployment executed.

#### track-c/module-03/lesson-3.4 — Helm, ingress, replicas and persistent state

**Inventory:** position 4 within module 3 of collection 12; [source at line 64](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/03-deploy.md#L64).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 250 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why might blindly scaling a stateful identity or sync component cause problems rather than improve availability?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/kubernetes/](https://www.thunderbolt.io/docs/self-hosting/kubernetes/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../track-b/01-source-licensing-and-architecture.md`.

**Assessment — Complete rewrite:** Kubernetes/Helm receive short definitions, followed immediately by ingress, StorageClass-like persistence, requests, readiness and stateful replica constraints. The two-pod/one-database thought experiment lacks failure observations and taught recovery logic. It cannot support its advanced replica question without external study; essentially the entire explanatory core needs rebuilding for this novice audience.

**Factual status / verification:** Chart/version-specific replica constraints V07; broad principles not identified as false.

#### track-c/module-03/lesson-3.5 — Infrastructure as code and cloud responsibility

**Inventory:** position 5 within module 3 of collection 12; [source at line 82](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/03-deploy.md#L82).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 250 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why can changing a Fargate-specific variable fail to change an EKS deployment?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/pulumi/](https://www.thunderbolt.io/docs/self-hosting/pulumi/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../track-b/01-source-licensing-and-architecture.md`.

**Assessment — Complete rewrite:** “Fargate and EKS targets” and “chart values” are used before explaining what ECS/Fargate/EKS are or which team owns which component. Listing network/storage/DNS/secrets/idle costs does not show a Pulumi resource or state/change relationship. The Fargate-variable/EKS assessment depends on details not taught at all.

**Factual status / verification:** AWS/Pulumi configuration mapping V07; cost exposure is correctly cautioned, no services created.

#### track-c/module-03/lesson-3.6 — Anonymous hosted agent and isolation

**Inventory:** position 6 within module 3 of collection 12; [source at line 100](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/03-deploy.md#L100).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 250 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why is removing sign-in a cost and abuse-control decision, not merely a user-interface choice?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/public-agent/](https://www.thunderbolt.io/docs/self-hosting/public-agent/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../track-b/01-source-licensing-and-architecture.md`.

**Assessment — Complete rewrite:** Restricted anonymous chat, independent PostgreSQL and no sync are useful boundaries. The trade-show design exercise adds rate limits, analytics, separate credentials and shutdown controls without a worked public-agent request/data/abuse path. Render-specific settings and what selects the agent remain unnamed. This is a risk checklist rather than an explanation of the documented product variant.

**Factual status / verification:** Render/public-agent availability and configuration V07; no endpoint deployed.

#### track-c/module-03/lesson-3.7 — Version pinning, migrations and rollback

**Inventory:** position 7 within module 3 of collection 12; [source at line 118](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/03-deploy.md#L118).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 250 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why might restarting the old container image after a migration leave the application broken?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/upgrading/](https://www.thunderbolt.io/docs/self-hosting/upgrading/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../track-b/01-source-licensing-and-architecture.md`.

**Assessment — Substantial revision:** Image-versus-database rollback, digests and isolated recovery are important distinctions. The version-A-to-B required-field scenario is concrete but no migration state or recovery decision is worked through. “Review changelog, version alignment and client compatibility” provides no actual release example. Keep the reasoning, add teaching evidence only in a later authorized revision.

**Factual status / verification:** Actual migration/rollback guarantees V07; no upgrade run.

#### track-c/module-03/lesson-3.8 — Recovery scope and encrypted state

**Inventory:** position 8 within module 3 of collection 12; [source at line 136](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/03-deploy.md#L136).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 250 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why would restoring only chat tables fail to restore readable encrypted history?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/backup-and-restore/](https://www.thunderbolt.io/docs/self-hosting/backup-and-restore/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../track-b/01-source-licensing-and-architecture.md`.

**Assessment — Substantial revision:** Operator backup versus device attachments/personal keys is a strong product-specific distinction. “Restored coherently” hides the mechanism that the question then expects the learner to explain. No completed lost-device/failed-database recovery matrix identifies surviving copies, required recovery material or an unrecoverable case.

**Factual status / verification:** Backup scope/current recovery behavior V02/V12; no restore performed.

#### track-c/module-03/lesson-3.9 — Liveness, readiness and dependency probes

**Inventory:** position 9 within module 3 of collection 12; [source at line 154](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/03-deploy.md#L154).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 250 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why should a monitoring system avoid treating every non-200 response as the same outage?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/monitoring/](https://www.thunderbolt.io/docs/self-hosting/monitoring/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../track-b/01-source-licensing-and-architecture.md`.

**Assessment — Substantial revision:** The supplied statuses (healthy API/DB, sync timeout, model unconfigured) support real diagnostic reasoning, and the paid model-probe warning is appropriate. It still provides no example status payload or endpoint/status interpretation. Liveness versus readiness is in the title, but their difference is not actually explained in the body.

**Factual status / verification:** O10 supports shallow/deep probes; endpoint examples not exercised. No false availability promise.

### track-c / module-04 — Configure

Collection: **Track C — Documentation Deep Dive**; manifest sequence **12.4**. Module study estimate **110 min**, collection estimate **725 min**. Manifest: [track-c/session.json](../../learning/track-c/session.json). Module source: [04-configure.md](../../learning/track-c/04-configure.md).

**Existing prerequisite/objective context:** The lessons instruct reading the linked source and earlier foundations if unfamiliar; they do not supply a precise prerequisite-lesson list. README allows any order, despite technical dependencies.

**Shared exercise and assessment context:** `track-c/module-04/exercise-01` — Configure comprehension. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. How could a chat that once used a confidential model later expose its context to a standard provider?
3. Identify one version-dependent claim and describe how to verify it without changing a production system.
2. Explain how you would design a safe, synthetic demonstration.
4. Why can changing a runtime environment variable fail to change a frontend setting baked into an existing image?
5. Why would a correct login page not prove the callback, session or organization access policy is working?
6. Why is matching provisioned accounts by mutable email potentially unsafe, and why is SCIM deletion not necessarily deletion of stored data?

Inline Assessment/Knowledge check prompts remain inside each lesson. The module exercise repeats those questions and sometimes adds generic version/synthetic-demo questions. The assessment line under each lesson below reproduces the local prompt.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 4.1 | 4 | 3 | 3 | 5 | 3 | 2 | 4 | 3 | 3 | 2 | Complete rewrite |
| 4.2 | 4 | 3 | 4 | 5 | 4 | 3 | 4 | 3 | 3 | 3 | Substantial revision |
| 4.3 | 4 | 3 | 3 | 5 | 3 | 3 | 4 | 3 | 3 | 2 | Complete rewrite |
| 4.4 | 4 | 3 | 4 | 5 | 4 | 4 | 4 | 3 | 3 | 3 | Substantial revision |

#### track-c/module-04/lesson-4.1 — Runtime settings, build settings and administrative boundaries

**Inventory:** position 1 within module 4 of collection 12; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/04-configure.md#L3).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 110 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why can changing a runtime environment variable fail to change a frontend setting baked into an existing image?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/configuration/](https://www.thunderbolt.io/docs/self-hosting/configuration/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../track-b/01-source-licensing-and-architecture.md`.

**Assessment — Complete rewrite:** Runtime versus frontend build scope is the right organizing distinction, yet the matrix contains no actual named setting or sample value. A novice is asked to invent purpose, secrecy, dependency and rebuild effects without seeing one row. Imported provider connections also make “environment variables validated when the API starts” an incomplete mental model of effective settings.

**Factual status / verification:** O07/O06 demonstrate setting-specific lifecycle; F01 qualification and V07 required.

#### track-c/module-04/lesson-4.2 — OIDC, SAML and sign-in sessions

**Inventory:** position 2 within module 4 of collection 12; [source at line 21](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/04-configure.md#L21).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 110 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why would a correct login page not prove the callback, session or organization access policy is working?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/authentication/](https://www.thunderbolt.io/docs/self-hosting/authentication/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../../assets/diagrams/doc-identity.svg`; `../session-01/04-privacy-independence.md`.

**Assessment — Substantial revision:** The extra foundational authentication/authorization/provisioning/session paragraph and identity diagram help. They appear after OIDC/SAML claims and the conceptual investigation rather than preparing the reader first. Redirect/callback/issuer/discovery/session issuance are not followed through one fictional sign-in with expected states. “Avoid matching ... email” is sensible but would benefit from a concrete lifecycle example.

**Factual status / verification:** SSO/email primary-mode implementation and session behavior V13; no auth test performed.

#### track-c/module-04/lesson-4.3 — Provisioning and stable identity matching

**Inventory:** position 3 within module 4 of collection 12; [source at line 44](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/04-configure.md#L44).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 110 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why is matching provisioned accounts by mutable email potentially unsafe, and why is SCIM deletion not necessarily deletion of stored data?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/provisioning/](https://www.thunderbolt.io/docs/self-hosting/provisioning/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../session-01/04-privacy-independence.md`.

**Assessment — Complete rewrite:** SCIM is called a standard but not expanded; connection-scoped external IDs and SSO-claim matching are presented without a mapping table. “Suspension, deletion and reactivation differ” names the crucial issue without showing the transitions. The employee scenario is assigned, not demonstrated, so the deletion question is under-taught.

**Factual status / verification:** Current provisioning matching/deletion semantics V13; no administrative API invoked.

#### track-c/module-04/lesson-4.4 — Inference routes and billing boundaries

**Inventory:** position 4 within module 4 of collection 12; [source at line 62](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/04-configure.md#L62).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Intermediate = 20 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 110 min.

**Exercise/assessment:** shared module exercise above; inline prompt: How could a chat that once used a confidential model later expose its context to a standard provider?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/self-hosting/models/](https://www.thunderbolt.io/docs/self-hosting/models/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); `../session-02/01-setup-and-model-routes.md`.

**Assessment — Substantial revision:** The lesson separates local/user-key/managed billing and avoids treating confidential inference as a whole-chat guarantee. It never completes the requested diagram with payer, credential holder, transport and reader for one route. “Documented exceptions for local models” is left unspecified. A beginner still needs the missing Models setup link from core 2.2 to use this knowledge.

**Factual status / verification:** O06/O08 bound credential/billing paths; actual route/config/provider eligibility V01/V04.

### track-c / module-05 — Administer

Collection: **Track C — Documentation Deep Dive**; manifest sequence **12.5**. Module study estimate **90 min**, collection estimate **725 min**. Manifest: [track-c/session.json](../../learning/track-c/session.json). Module source: [05-administer.md](../../learning/track-c/05-administer.md).

**Existing prerequisite/objective context:** The lessons instruct reading the linked source and earlier foundations if unfamiliar; they do not supply a precise prerequisite-lesson list. README allows any order, despite technical dependencies.

**Shared exercise and assessment context:** `track-c/module-05/exercise-01` — Administer comprehension. Existing questions follow; shared by this module, not a separate exercise per lesson.

1. Why is revoking an offline device not a reliable remote wipe?
2. Which evidence would justify a claim that an administrator cannot read a particular field, and which parts of the system could still process its plaintext?
3. Identify one version-dependent claim and describe how to verify it without changing a production system.
4. Why is disabling an identity-provider login insufficient evidence that all existing application access has ended?

Inline Assessment/Knowledge check prompts remain inside each lesson. The module exercise repeats those questions and sometimes adds generic version/synthetic-demo questions. The assessment line under each lesson below reproduces the local prompt.

| Lesson | TA | ID | CL | TS | PE | PK | EA | SQ | LP | EV | Disposition |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 5.1 | 4 | 3 | 4 | 5 | 3 | 3 | 4 | 3 | 3 | 3 | Substantial revision |
| 5.2 | 4 | 3 | 4 | 5 | 4 | 4 | 4 | 3 | 3 | 3 | Substantial revision |
| 5.3 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | 3 | 4 | Substantial revision |

#### track-c/module-05/lesson-5.1 — Enrollment, organization access and anonymous sessions

**Inventory:** position 1 within module 5 of collection 12; [source at line 3](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/05-administer.md#L3).

**Existing learning objectives:** - Explain the relevant components, responsibilities and practical trade-offs. - Recognize configuration-dependent behavior and identify evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 90 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why is disabling an identity-provider login insufficient evidence that all existing application access has ended?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/admin/users-and-access/](https://www.thunderbolt.io/docs/admin/users-and-access/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); `../session-01/04-privacy-independence.md`.

**Assessment — Substantial revision:** Enrollment, verified domains, waitlists and anonymous allowances are product-specific, and login versus authorization is distinguished. The fictional contractor exercise supplies no actual policy state or decision outcome. The question about existing sessions requires offboarding/session-revocation semantics not taught beyond a caution. Organization-admin resources are also absent from this module's coverage.

**Factual status / verification:** Current Users/access policy V13; Organization Resources gap confirmed O16/F03.

#### track-c/module-05/lesson-5.2 — Device trust, revocation and recovery

**Inventory:** position 2 within module 5 of collection 12; [source at line 21](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/05-administer.md#L21).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **2 min reading** (excludes exercise/source study). Module total: 90 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Why is revoking an offline device not a reliable remote wipe?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/admin/devices/](https://www.thunderbolt.io/docs/admin/devices/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); `../session-01/04-privacy-independence.md`.

**Assessment — Substantial revision:** Offline revocation versus wipe is explained plainly and the lost-laptop scenario is relevant. Most teaching comes from the FAQ despite the lesson's Devices and Accounts source label. Recovery methods are deferred to “applicable to the deployment” without a worked lost-all-devices case or expected result, so the learner cannot reason through recovery independently.

**Factual status / verification:** O04/O05 bound revocation; version-specific recovery/escrow V02/V12.

#### track-c/module-05/lesson-5.3 — Encryption and trust boundaries

**Inventory:** position 3 within module 5 of collection 12; [source at line 39](https://github.com/jenozu/thunderbolt/blob/f79f1e1095a0cea06da16cc4038e4b983a481662/learning/track-c/05-administer.md#L39).

**Existing learning objectives:** - Explain the concept and distinguish it from related system responsibilities. - Identify trust boundaries, configuration dependencies and evidence needed for verification.

**Duration:** Existing inventory category estimate: Advanced = 30 min; not a measured duration. Existing app estimate: **3 min reading** (excludes exercise/source study). Module total: 90 min.

**Exercise/assessment:** shared module exercise above; inline prompt: Which evidence would justify a claim that an administrator cannot read a particular field, and which parts of the system could still process its plaintext?.

**Supporting references in this lesson:** [https://www.thunderbolt.io/docs/admin/security-and-privacy/](https://www.thunderbolt.io/docs/admin/security-and-privacy/); [https://www.thunderbolt.io/docs/](https://www.thunderbolt.io/docs/); [https://www.thunderbolt.io/docs/faq/](https://www.thunderbolt.io/docs/faq/); [https://www.thunderbolt.io/docs/customize/](https://www.thunderbolt.io/docs/customize/); [https://www.thunderbolt.io/docs/using/connections/](https://www.thunderbolt.io/docs/using/connections/); [https://www.thunderbolt.io/docs/self-hosting/requirements/](https://www.thunderbolt.io/docs/self-hosting/requirements/); [https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/src/db/encryption/config.ts](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/src/db/encryption/config.ts); [https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/shared/e2ee-types.ts](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/shared/e2ee-types.ts); [https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/internals/architecture/e2e-encryption.md](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/internals/architecture/e2e-encryption.md); `../../assets/diagrams/doc-security.svg`; `../session-01/04-privacy-independence.md`.

**Assessment — Substantial revision:** This is one of the strongest documentation lessons: it cites a pinned field map/key-setup/architecture, preserves contradictory older text and separates sync encryption from inference and local data. Account key/data key/wrapped key/cutover/escrow and readable metadata arrive densely; no completed field→recipient→protection table or staged prerequisite check supports the assessment. Preserve the source work while deepening explanation.

**Factual status / verification:** Official wording conflict confirmed O01/O08; pinned source interpretation and installed behavior still V02/V07, no security guarantee.
