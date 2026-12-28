# PL.00.02 — Product Learning Curriculum Plan

Status: **Provisional; independent planning complete, awaiting PL.00.01 reconciliation.**
PL.00.03 coordinator disposition: the nine-module study overlay is recommended with the qualifications in [the reconciliation](PL.00.03-RECONCILIATION.md). This original planning record retains its historical provisional wording and source baseline.
Prepared: 2026-12-28. Repository baseline: `f79f1e1095a0cea06da16cc4038e4b983a481662`.
Branch: `docs/pl-00-02-curriculum-planning`.

## Purpose and authority

Build the owner's ability to use Thunderbolt, reason about its behavior and explain it independently. Product understanding comes before roadmap development, articles, videos and portfolio expansion under the present PL.00.02 assignment. This is a proposed study overlay, not an enacted replacement of the ten-session roadmap, Track C or any progress system. Historical governance prioritizes portfolio work and, later, owner-led roadmap development; the current assignment changes the priority for this checkpoint only. Shared governance and status files have not been edited.

P01–P09 below are **planning module labels**, not new lesson IDs or completion keys. Existing sessions, modules, lessons, exercises, answers, browser storage and Roadmap remain intact. No lessons are rewritten or individually scored. Track B implementation, W12 feature work, Master Harness, publication and deployment are outside this assignment. Planning completion is not owner learning completion.

Companion documents: [dependency map](CURRICULUM-DEPENDENCY-MAP.md) and [lesson mapping](CURRICULUM-LESSON-MAPPING.md).

## Evidence reviewed and present organization

Read repository governance in [Project Focus](../PROJECT_FOCUS.md), [master checklist](../MASTER_CHECKLIST.md), [project brief](../PROJECT_BRIEF.md), [status](../PROJECT_STATUS.md), [decision log](../DECISION_LOG.md), [original roadmap](../../ROADMAP.md) and [owner-led curriculum](../OWNER_LED_ROADMAP_CURRICULUM.md). The owner-led curriculum is base64 text in this baseline; its decoded text was inspected without changing the file. Read the learning manifests and original lesson material, instructor guidance, reference notes, source/claim registers, Track C inventory/source review and relevant Track B architecture material.

The ten original sessions contain 24 modules and 45 lessons: Session 1 foundations, Session 2 testing, Sessions 3–7 audience/writing/marketing/community, Session 8 practical workflows, Sessions 9–10 portfolio/presentation. Track C adds 30 lessons in five large documentation-category modules. Track B contains nine optional engineering/reference lessons. These counts describe the baseline, not a target curriculum size.

Structural observations, not quality grades:

- Product experimentation occupies Session 2, but workflow decomposition and independent result checking wait until Session 8. Move their study use forward, before persuasive work.
- Everyday product features are concentrated in optional Track C. A novice following only the core sequence can reach article drafting without explicit study of projects, memory, search or device behavior.
- Core foundations and Track C Start Here overlap in identity, cost and privacy. Assign one introduction and use the other for a focused comparison or later retrieval check.
- Track C is organized by documentation navigation. Its large Using and Deploy modules contain several distinct prerequisites; study slices need a dependency order rather than blanket prerequisites such as “product overview.”
- Application settings, model routes, server configuration and organization controls need separate responsibility labels. They should reconnect through one end-to-end request example.
- Educational explanation is useful throughout. Finished articles, campaigns and hiring presentations are separate outputs and should not govern readiness for product study.

Official sources opened on 2026-12-28 are listed below. These are live, unversioned documents, not proof of the installed product. Production Learning Hub retrieval through web search failed; this plan is based on repository sources and does not claim an authenticated visual review or product runtime test.

## Proposed progression and completion standard

Study P01 → P02 → P03 → P04 → P05 → P06 → P07 → P08 → P09. The graph permits P05 after P03; it need not wait for an optional external-agent lab. Each module starts with a short recall attempt, introduces terms at their first practical use, applies them to synthetic data, then ends in independent explanation and a transfer question. Do not gate progress on elapsed hours, lesson counts or word counts.

Each module has two separately recorded states: **concept demonstrated** and **practice reproduced**. Readings or paper exercises cannot establish the latter. A blocked lab permits study to continue where dependencies allow; it does not pass the practical gate. Distinguish available, documented but untested, personally observed, planned, inferred and unresolved claims.

Use the existing instructor rubric (accuracy, reasoning, evidence/limitations, communication; each 0–2) for the owner's attempts, not for scoring lessons. Suggested concept gate: at least 6/8, no zero in accuracy or evidence, and no unresolved material privacy, permission or billing error. Remediate with a fresh scenario. Practical gates also require the observable result specified below. No automated completion or reinterpretation of old answers is proposed.

## Module designs

### P01 — Product identity, vocabulary and evidence

**Entry:** No technical prerequisites. Teach workspace, model, provider, agent, tool, context, local storage and source/version in plain language; deeper protocol mechanics wait for P04. Introduce the minimum privacy/cost check before any product use.

**Objectives:** Distinguish the product from a model; identify user, administrator and service responsibilities; separate a current capability from a plan; locate documentation appropriate to a question.

**Project:** Make a product orientation card for a fictional shipping team, with a request diagram and a small claim ledger. No marketing brief required.

**Measurable outcomes:** Explain the workspace/model/provider/tool roles without conflation; classify four claims with source/date/conditions; find the relevant guide for setup, data handling and a failed request; state what must be checked before sending synthetic input. Pass only when each claim's evidence class is justified.

**Reuse:** Core 1.1–1.4 and 1.9; selected privacy introduction from 1.7; Track C 1.1–1.2 as comparison/reference. Full mappings and audit flags are in the companion table.

### P02 — Access, model configuration and first successful task

**Entry:** P01 concept gate plus a supported accessible test environment and a clearly authorized no-charge route for any actual inference. Do not make self-hosting expertise a prerequisite for a first chat.

**Objectives:** Identify client, backend, account and inference dependencies; distinguish user model settings from provider billing; record a first result; isolate startup, sign-in and inference failures.

**Project:** Environment passport plus one short synthetic packing-summary test. Record OS/client/server/build or unknown, date, route, prerequisites, expected answer, actual answer and blocker. Compare a local endpoint, a user key and a deployment-provided route on paper; execute only the available authorized route.

**Measurable outcomes:** Fill all environment fields or label them unknown; explain who controls model choice and pays for each paper route; produce and verify one response; diagnose one failure case using an observation at each relevant layer. A selectable model or successful sign-in alone does not pass inference practice.

**Reuse:** Core 2.1–2.2; Track C 2.1, 2.11 and 4.4. Do not require the A01 subscription investigation to complete a first task.

### P03 — Everyday work: chats, projects, memory and retrieval

**Entry:** P02 concepts; P02 runtime access for labs. Introduce instruction, saved memory, conversation retrieval, attachment and local index before comparing their roles.

**Objectives:** Organize a task in a project; distinguish mechanisms that provide context; retrieve prior work; recognize platform/preview constraints before using voice, import/export or embedded browsing.

**Project:** Two synthetic chats with distinguishable text markers in a test project. Predict the effect of project instructions, compare saved memory with chat retrieval, and look up a marker. Add a harmless test attachment only if supported. Use disposable test state and review any memory change; do not export the owner's existing conversations or delete existing projects.

**Measurable outcomes:** Correctly select the mechanism for four cases (recurring instruction, lasting preference, earlier message, attached input); record predicted versus observed retrieval behavior; explain a failed lookup without assuming semantic search; identify whether an optional feature exists on the tested platform. Voice/browser/import/export demonstrations may remain blocked; their limitations must still be explained.

**Reuse:** Track C 2.2–2.5, 2.7–2.8, 2.10–2.11. Learn a simple skill as an instruction here; compare its capability/permission boundary in P04.

### P04 — Extensions: skills, MCP tools and ACP agents

**Entry:** P02 and P03 concepts, including context and instruction scope. Introduce endpoint, client/server, authentication, authorization and read-only operation with a concrete tool example before protocol names.

**Objectives:** Compare built-in assistant and external-agent routes; distinguish instructions, tool capabilities and permissions; verify a known tool result; trace where model and tool choices are controlled.

**Project:** Route comparison card and one trusted read-only synthetic lookup if available. Separately observe an external-agent route only when compatible, authorized and cost-clear. Do not install an untrusted server to satisfy the project. A paper trace is the fallback, labeled untested.

**Measurable outcomes:** Assign MCP, ACP and skill roles correctly in three scenarios; explain why the same tool need not be available on both routes; distinguish endpoint discovery, authorization, invocation and answer correctness; record each lab as pass/fail/blocked. Predict approval behavior from the current route-specific documentation rather than assuming every tool asks first.

**Reuse:** Core 1.5–1.6, 2.3–2.4 and Track C 2.6. Subscription entitlement is a bounded verification question, not a protocol capability or required paid test.

### P05 — Data lifecycle, privacy, sync and recovery

**Entry:** P01–P03 concepts. P04 is needed only for advanced tool/agent data paths. Teach local-first versus local-only, sync versus backup, encryption versus access control, and recovery versus revocation as separate decisions.

**Objectives:** Trace input through storage, inference and optional services; reason about cross-device behavior; distinguish attachment content and credentials from synced records; explain what revocation and deletion cannot establish.

**Project:** Data inventory and lost-device tabletop for the synthetic project. Classify conversation text, attachment bytes, credentials, metadata and exports by destination and verification needed. If two disposable authorized devices are available, predict then observe one harmless sync case; never revoke a real device or test account deletion.

**Measurable outcomes:** Label every destination in a selected request; correctly distinguish local storage, remote inference and synchronization; predict at least three second-device outcomes using the current guide; identify an export/recovery exposure and a revocation limitation. Preserve inconsistent encryption or standalone-mode statements with version-specific verification questions.

**Reuse:** Core 1.7; Track C 1.2, 2.9, 5.2–5.3 and backup concepts from 3.8. Actual device or recovery labs are optional and separately recorded.

### P06 — Product architecture and configuration responsibilities

**Entry:** P02–P05 concepts. Before component names, teach frontend/backend, database, API, build time/runtime, localhost/remote host and HTTPS at the level needed to trace a request.

**Objectives:** Connect the product interface to its documented components; distinguish storage, sync, identity and inference; identify who changes a setting and when it takes effect; reason about platform routing differences.

**Project:** Annotated component/data-flow diagram for one selected route and a placeholder-only configuration matrix: setting purpose, device/server/organization scope, build/runtime/admin ownership, dependency, verification and restart/rebuild implication. No secrets or commands that change infrastructure.

**Measurable outcomes:** Trace one prompt and one sync operation separately; assign UI, local store, backend, database, sync and identity responsibilities; locate primary evidence for each component; explain why a server environment change may not change an existing client build. Annotate version uncertainty rather than invent implementation details.

**Reuse:** Track C 3.1–3.2 and 4.1; selected Track B 11.2–11.4 for read-only architecture study. Advanced callback/concurrency engineering in Track B is optional, not a product-learning prerequisite.

### P07 — Deployment and administration literacy

**Entry:** P05–P06. Teach identity versus access versus provisioning before SSO/SCIM. Product understanding requires explaining operations, not operating every hosting target.

**Objectives:** Compare evaluation and organization deployment needs; distinguish personal resources from organization-provided ones; reason about authentication, access lifecycle, version change, recovery and health checks.

**Project:** Paper evaluation plan for a fictional three-person team: choose a topology, describe dependencies, map join/change/leave events with stable identities, classify personal versus organization resources, and define a backup/restore and upgrade verification plan. Read current organization-resource guidance as a candidate coverage gap.

**Measurable outcomes:** Justify a deployment choice against two alternatives; separate sign-in, authorization and provisioning in three lifecycle cases; assign resource/configuration ownership; identify recovery assets, one rollback risk and one dependency health check. Explain a missing capability without assuming an absent button proves a backend access rule.

**Reuse:** Track C 3.1–3.9, 4.1–4.3 and 5.1–5.3 as bounded study slices. Kubernetes/AWS/Render execution, real identity-provider setup, SCIM changes, deployment, paid services and production administration are not required. A later local evaluation lab would need separate scope and authorization; none is performed here.

### P08 — Verified practical workflows and diagnosis

**Entry:** P02 practice reproduced, P03–P06 concepts and P07 literacy. Tool-based workflow additionally requires P04's relevant practice; use plain text when a connector is unavailable.

**Objectives:** Choose capabilities on evidence; decompose a real-world task; verify deterministic facts independently; diagnose a failure and repeat a successful route.

**Project:** Reuse the fictional count fixture in core 8.2: A-100 expected 12/count 10, B-200 8/8, C-300 4/5. Expected differences (count minus expected): −2, 0, +1; two discrepant SKUs. Ask Thunderbolt for a reviewed exception narrative, not authoritative arithmetic or an SAP connection. Keep a manual baseline and record setup, review and corrections. Repeat from a documented equivalent starting state.

**Measurable outcomes:** Preserve all three quantities and differences; identify both discrepant SKUs; substantiate narrative claims from the fixture; reproduce the task twice and record actual variation; diagnose one observed failure or clearly labeled hypothetical failure. No invented savings or employer data. A blocker leaves the practical gate open.

**Reuse:** Core 8.1–8.2, 1.8, 2.3 and 5.1–5.3. Core 8.3–8.4 can supply a private annotated walkthrough structure; finishing D05 or recording a video is not required.

### P09 — Explain, teach back and transfer

**Entry:** Concept gates P01–P08 and P08 practical evidence for any “I tested” claim. A learner with blocked labs can demonstrate conceptual understanding but cannot claim end-to-end practical readiness.

**Objectives:** Explain product behavior to a beginner and a technical reader; use a diagram and evidence appropriately; answer unfamiliar questions; communicate uncertainty and limits confidently.

**Project:** Private teach-back and short reproducible walkthrough of P08, plus a fresh scenario: a fictional analyst needs to retrieve earlier instructions on another device while a tool is unavailable. Explain the likely boundaries and a safe verification plan. No finished article, publication, contract pitch or arbitrary word count.

**Measurable outcomes:** Explain workspace/model/agent/tool roles in own words; accurately trace context/data/permissions for the fresh case; give a novice instructions with prerequisites and expected observations; answer a privacy, a billing and a failure question with bounded sources or explicit unknowns. Apply the rubric and correct critical errors using a second fresh question. Optional reader feedback must be actual, not invented.

**Reuse:** Core 4.1–4.2, 5.1–5.3, 8.3 and 10.3–10.4; selected audience/value reasoning from 3.1–3.3. D01–D05 acceptance, portfolio work and professional discussion remain separate.

## Missing foundations and lesson boundaries

These are proposed instructional bridges, not statements that the audit found a lesson defective or that new files must be created.

| Need | Where and how to teach it | Boundary / reuse decision | Audit dependency |
|---|---|---|---|
| Documentation literacy: tutorial/reference/explanation, version and evidence class | P01 claim exercise; revisit at each lab | Reuse core 1.9, 4.2 and 5.1 together; add only the missing novice scaffold | A02 |
| Minimum computing/network vocabulary | Before first settings task in P02; expand before P04/P06 | Define URL, endpoint, localhost, client/server, credential, API and build/runtime at first use; Word Bank is a lookup aid, not a separate memorization course | A01/A04 |
| Everyday product context mechanisms | P03 side-by-side tasks, then P04 extension comparison | Teach chat/project/memory/retrieval together for contrast; keep skills versus tool/agent permissions a separate next lesson | A01/A03 |
| Prediction → action → observation → diagnosis | First task P02 and every later lab | Reuse core 2.x/5.x/8.x test-log conventions, not repeated setup essays | A02/A05 |
| Resource ownership and settings scope | P02 personal settings, P06 architecture, P07 organization controls | Separate user operation from operator configuration; current Organization Resources guide has no dedicated baseline Track C lesson | A03/A04 |
| Data lifecycle and platform differences | P05, reinforced by P06 diagrams | Keep local-first, inference confidentiality, sync, backup and revocation distinct; link rather than repeat full explanations | A03/A04 |
| Practical capstone before publishing | P08, then P09 teach-back | Move study use of workflow lessons forward; retain original D05 and D02 acceptance separately | A05/A06 |

Detailed deployment recipes belong to optional operator practice, separate from P07 conceptual comparisons. Do not compress OIDC, SAML and SCIM into a single undifferentiated “login” lesson. Do not split every official page into a mandatory lesson; group by the decision the learner must make. Repeat retrieval questions across modules, not duplicated expository sections. Retain source references and useful exercises until the audit determines whether adaptation is necessary.

## Audit reconciliation register — stop gate

No PL.00.01 result was assumed or incorporated. All reuse placements are candidates pending its findings; no retain/rewrite decision below is a quality verdict.

| ID | Confirmation required from PL.00.01 / coordinator | Affected decisions | Resolution evidence required |
|---|---|---|---|
| A01 | Which beginner prerequisites are actually taught versus only named? | P01–P04 vocabulary bridges | Audit references to exact qualified lessons and learner misconceptions; confirm minimum additions |
| A02 | Which repeated explanations/exercises can be reused intact? | Identity, evidence, setup and troubleshooting grouping | Reuse/repair/replace findings; assign a canonical teaching location without deleting IDs |
| A03 | Current docs coverage and capability accuracy, including organization resources and platform/preview behavior | P03–P07 source slices | Audit source/date/version comparisons; reconcile inventory drift without claiming exhaustive live coverage |
| A04 | Conflicting standalone/backend and encryption wording; current agent/tool/skill and configuration behavior | P02/P04–P07 | Version/platform/configuration-specific bounds; unresolved claims stay labeled, no universal guarantee |
| A05 | Whether existing exercises genuinely require observation and independent correctness checks | P02–P05/P08 lab gates | Audit exercise findings; preserve proven tasks and improve only demonstrated gaps in a later checkpoint |
| A06 | Fit of product-first sequence with original deliverable dependencies and preserved progress | P08/P09, deferred portfolio lessons | Coordinator decision on study overlay and later implementation scope; no automatic remapping of completion |

Reconciliation procedure for the coordinator: compare audit findings with A01–A06; record accepted/revised/rejected placements and evidence in a subsequent authorized change; resolve contradictions before approving instructional claims; confirm preserved IDs/progress and scope; approve a bounded later checkpoint only if requested. This branch stops at the independent provisional plan and draft PR. It neither waits for nor starts the audit, lesson rewrites or subsequent checkpoints.

## Source register and limitations

Repository links above and the lesson mapping establish the local baseline. Official pages opened on 2026-12-28:

| Source | Planning use and bounded observation |
|---|---|
| [Introduction](https://www.thunderbolt.io/docs/) | Product roles and documentation categories; wording on encryption differs from detailed guides |
| [Using overview](https://www.thunderbolt.io/docs/using/) | Everyday feature families, setting responsibilities and preview distinctions |
| [Connections](https://www.thunderbolt.io/docs/using/connections/) | Route-specific tool/agent behavior and permission distinctions; verify the tested build |
| [Apps and Sync](https://www.thunderbolt.io/docs/using/apps-and-sync/) | Device-first data, credential/file distinctions and platform constraints |
| [Self-hosting](https://www.thunderbolt.io/docs/self-hosting/) | Component responsibilities and alternative topologies for conceptual study |
| [Configuration](https://www.thunderbolt.io/docs/self-hosting/configuration/) | Client build versus backend/runtime and operator settings |
| [Models](https://www.thunderbolt.io/docs/self-hosting/models/) | Credential ownership and billing routes; no specific model catalog or price frozen into the plan |
| [Security and Privacy](https://www.thunderbolt.io/docs/admin/security-and-privacy/) | Data-boundary verification and unresolved introduction wording |
| [Organization Resources](https://www.thunderbolt.io/docs/admin/organization-resources/) | Current admin/resource responsibility topic absent as a dedicated lesson in the 30-row baseline inventory |

No claim of exhaustive live documentation coverage, source-code/security audit, current deployment verification, paid service use or personal learning completion. Repository reports of earlier CI or doc coverage are historical evidence, not checks performed by this planner.

## Coordinator handoff

Deliverables are this plan, the dependency map and the exhaustive qualified lesson crosswalk. Changed scope is three new Markdown files only. Verification checks local links, manifest/lesson references, mapping coverage, dependency acyclicity, formatting and diff scope; actual results and commit/PR identifiers are supplied in the draft PR and final handoff. App/browser tests are unnecessary for an unconsumed documentation overlay; workflow path filters may skip this change. No CI or runtime pass is inferred from that skip. Do not merge, deploy, alter shared status or proceed beyond audit reconciliation.
