# Curriculum dependency map — PL.00.02

Status: **Provisional; await PL.00.01 reconciliation.** Baseline `f79f1e1095a0cea06da16cc4038e4b983a481662`; 2026-12-28. This map proposes study order only. P labels are not app IDs. See [plan and module outcomes](PL.00.02-CURRICULUM-PLAN.md) and [existing lesson crosswalk](CURRICULUM-LESSON-MAPPING.md).
PL.00.03 coordinator disposition: use this as the recommended conceptual dependency map, subject to the evidence and blocked-practice qualifications in [reconciliation](PL.00.03-RECONCILIATION.md); it is not app navigation.

## Required concept relationships

An arrow means the prior concept gate supports the next module. These are instructional dependencies, not asserted prerequisites in current application metadata. The table is authoritative; the compact diagram omits transitive edges.

```mermaid
flowchart TD
 P01["P01 Identity and evidence"] --> P02["P02 First configured task"]
 P02 --> P03["P03 Everyday product use"]
 P03 --> P04["P04 Extensions and routes"]
 P03 --> P05["P05 Data lifecycle"]
 P04 --> P06["P06 Architecture and configuration"]
 P05 --> P06
 P06 --> P07["P07 Deployment and admin literacy"]
 P07 --> P08["P08 Verified workflows"]
 P08 --> P09["P09 Explain and transfer"]
```

| Module | Required prior concept gates | Dependency rationale | Additional practice prerequisite | Unlock evidence |
|---|---|---|---|---|
| P01 | None | Product identity precedes route and cost claims | No account needed | Roles explained; source-backed evidence classifications |
| P02 | P01 | Know what is being configured and what may leave the device | Supported test environment and authorized no-charge inference route | Environment passport; independently checked first response, or explicit lab blocker |
| P03 | P01, P02 | Context comparisons need a known conversation/route | P02 runtime access for observations | Four mechanisms distinguished; retrieval prediction and observation separated |
| P04 | P01, P02, P03 | Understand model choice, context and instructions before tools and external agents | Safe read-only connection for tool lab; compatible cost-clear agent for agent lab | Correct role/permission reasoning; separate connectivity, invocation and correctness records |
| P05 | P01, P02, P03 | Data lifecycle builds on actual messages and context | Two disposable devices only for optional sync observation | Data inventory and lost-device reasoning; no universal privacy claims |
| P06 | P02, P03, P04, P05 | Component diagrams must explain behavior already understood | Documentation and optional read-only pinned source access; no build required | Prompt/sync traces and configuration matrix |
| P07 | P05, P06 | Identity, resources and operation depend on data and service boundaries | No cloud account, deployment or administrator changes required | Topology rationale, lifecycle cases, ownership and recovery plan |
| P08 | P02, P03, P04, P05, P06, P07 | A verified workflow integrates product roles, data limits and configuration reasoning | P02 inference practice reproduced; P04 relevant practice reproduced only if a tool/agent route is used | Two reproducible runs with correct fixture results; actual corrections and variation |
| P09 | P01–P08 | Teach-back must transfer the accumulated model to a fresh case | P08 practice reproduced for practical-readiness claims | Independent explanation, actionable walkthrough and corrected transfer answers |

P05 may start after P03 while P04's optional lab is blocked; P04 concept completion is still required before P06. P05's advanced agent/tool trace additionally depends on P04. Suggested linear order remains P01–P09 for a learner who prefers one task at a time.

## Within-module study order and concepts to combine

| Module | Proposed study slices, in dependency order | Teach together | Keep separate |
|---|---|---|---|
| P01 | Identity → roles/terms → evidence classes → minimum data/cost check | Workspace/model/provider distinctions and one concrete request | Roadmap awareness from roadmap implementation |
| P02 | Environment/access → route and billing check → first task → failure isolation | Model setting, expected output and observation log | Account sign-in, inference entitlement and connection success |
| P03 | Chat context → projects → saved memory/retrieval → skills as instructions → optional voice/browser/import/export | Projects, saved memory and retrieval in contrasting cases | Optional platform-specific features from mandatory basic chat practice |
| P04 | Client/server and authorization → skill/tool/agent comparison → read-only tool test → conditional agent test | MCP/ACP comparison using the same task | Billing verification from protocol support; MCP connection permissions from ACP prompts |
| P05 | Local data/inference → sync and attachment scope → recovery/exports → lost-device scenario | One lifecycle inventory across boundaries | Sync from backup; revocation from wipe; storage encryption from inference confidentiality |
| P06 | Frontend/backend/API/network terms → component map → request and sync traces → setting ownership | Same components revisited through observable behavior | User settings, build inputs, runtime settings and admin resource records |
| P07 | Topology/requirements → single-host evaluation model → other topology comparisons → identity/access/provisioning → organization resources → upgrade/backup/monitoring | Operational dependencies and their failure symptoms | SSO from SCIM; conceptual literacy from running deployment recipes |
| P08 | Decompose task → fixed fixture/baseline → select verified route → run/check → repeat/diagnose | Correctness, elapsed effort and review burden | Synthetic findings from customer productivity claims |
| P09 | Recall → beginner explanation → technical diagram → actionable walkthrough → fresh transfer question | Evidence and explanation with the same demonstrated task | Product readiness from D01–D05, articles, videos and contract preparation |

## Vocabulary prerequisites at point of use

- Before P02 settings: application/client, account, backend, URL/endpoint, credential, provider, model, inference and observed versus expected result.
- Before P03 context tasks: message/history, context window, persistent instruction, memory, retrieval, attachment and local index.
- Before P04 integrations: API, client/server, authentication, authorization, read-only operation, tool schema, skill, MCP and ACP. Protocol internals are not needed for the first chat.
- Before P05 lifecycle: storage, sync, backup, plaintext/ciphertext at a conceptual level, metadata, retention, export, device approval and revocation. No cryptographic algorithm study required.
- Before P06 architecture: frontend/backend, database, local/remote address, network request, HTTPS, build/runtime and configuration dependency.
- Before P07 operations: service/container, persistent volume, identity provider, SSO, OIDC/SAML, SCIM, stable identity, resource scope, migration, rollback, liveness/readiness and failure domain.

Use [Word Bank](../../learning/word-bank.json) and the [existing reference glossary](../../learning/track-b/05-reference-library-and-glossary.md) as supporting lookups. Presence of a definition is not evidence of independent understanding; A01 determines which bridges are actually needed.

## Practice blockers and recovery paths

| Blocker | Work that can continue | Gate that remains open | Evidence needed to clear it |
|---|---|---|---|
| No accessible product instance | Source reading, conceptual traces, paper configuration/lifecycle projects | P02/P03 runtime practice, P08 practical capstone | Authorized supported environment and recorded successful task |
| Route might incur charges or entitlement is unknown | Route comparison and documentation research | That route's inference practice | Current supported authentication/cost evidence; no paid experiment for this plan |
| No trusted read-only tool or compatible agent | P04 concepts and P05–P07 paper projects; plain-text P08 when base inference works | Relevant P04 tool/agent lab only | Known fixture, authorized route, actual invocation and independently checked result |
| One test device only | P05 inventory and lost-device tabletop | Optional multi-device observation | Second disposable environment and safe observation; not required for conceptual progression |
| Documentation conflicts with installed version | Other bounded concepts, discrepancy log and reduced workflow | Any claim depending on unresolved behavior | Source/release/build/platform comparison and actual observation when feasible |
| Output is wrong or inconsistent | Diagnosis and smaller task | P08 reproducibility and P09 practical readiness | Correct independent checks and repeated documented runs |

A fallback never upgrades a documented behavior to tested. A private annotated walkthrough can replace recording a video; it cannot replace actually running the demonstrated task.

## Preserved independent tracks and reconciliation

The current original session navigation and Track C optional flag are unchanged. Track B engineering and the separate Roadmap section are not prerequisites for P01–P09. P06 borrows read-only conceptual architecture slices only; no split-pane, threading, command-review or other feature implementation follows from this graph. D01–D05 and portfolio acceptance remain governed by their existing criteria, with no progress credit granted here.

At the audit stop gate, reconcile A01–A06 in the plan. In particular confirm missing prerequisites, reused versus adapted explanations, source drift, practical exercise sufficiency and compatibility with original completion records. No new lesson IDs, graph-driven app navigation or progress migrations are authorized by this proposal.
