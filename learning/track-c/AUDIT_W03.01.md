# W03.01 — Documentation quality audit and Module 1 checkpoint

Audit of Track C (Documentation Deep Dive) as it stood on `main` at `f79f1e1`: 30 lessons in five modules. Upstream comparison used `thunderbird/thunderbolt` at `b9a7973` and the live docs on 2026-12-21.

## Findings

| Problem | Evidence |
| --- | --- |
| Template instead of explanation | All 30 lessons use one of two fixed templates. 13 share the objective "Explain the concept and distinguish it from related system responsibilities"; the other 17 share "Explain the relevant components, responsibilities and practical trade-offs" |
| Boilerplate repeated | "No paid …" and "not a claim of equivalent coverage" appear in all 30; a generic "draft an explainer" prompt appears in all 30 |
| Paper exercises only | Practical work asks for "a labelled paper model" or "a reasoned model". No lesson reads source or checks a prediction |
| No code, configuration or payloads | 0 of 30 lessons contain a code block |
| Few diagrams | Images in 5 of 30 lessons; `doc-sync.svg` is rows of labelled boxes with one arrow chain under the heading "related boundaries / dependencies" |
| Metadata before content | Each lesson opens with access dates and five "related sources", the same five links on many unrelated lessons |
| Missing prerequisites | Module 1 uses ACP, inference and backend before explaining them |
| Sequencing | Module 1 went from overview to cost and privacy to troubleshooting without ever explaining how a request works |
| Missing facts that matter | No mention that built-in MCP tool calls run without per-call approval, or that provider keys in the environment are imported once and then ignored |
| Unresolved where source decides it | Encryption was left as "inconsistent wording"; the backend hard-codes it on |
| Interface | Right-hand rail broke lesson numbers across lines; "On this page" appeared twice on wide screens |

Modules 2–5 were read for the patterns above. Their factual claims were **not** re-verified in this checkpoint.

## Before and after

**What is Thunderbolt?** Before, the whole explanation:

> Separate the interface, the model that generates output, an agent that may act on a request, and infrastructure that stores or relays information.

After: defines model, agent, tool and backend; shows which settings affect which agent; walks one question down both routes; points to the `connectToAgent` switch that implements the split.

**Diagnosis.** Before:

> A healthy API does not prove an individual provider or device works.

After: shows that `/v1/health` returns a constant from source, what each probe status means, how two different `429` errors differ, and three cases to diagnose.

**Privacy exercise.** Before: "Create a three-column cost and network matrix". After: name every party that handles a pasted price list on the web app, then compare with a worked answer.

## Module 1 now

| Number | Stored ID | Lesson |
| --- | --- | --- |
| 1.1 | `lesson-1.1` | What Thunderbolt is, and what it is not |
| 1.2 | `lesson-1.4` (new) | Follow one message from Send to reply |
| 1.3 | `lesson-1.2` | Where your data goes, and who pays |
| 1.4 | `lesson-1.3` | When something breaks, find the failing boundary |

Stored IDs keep completion marks and note links. A lesson already marked complete stays complete although its text changed. Exercise 01 keeps its three questions; new questions are in Exercise 02.

## Verification and limits

- Documented claims link to the live docs; source claims link to pinned upstream lines.
- Live introduction still says encryption is "optional"; FAQ and source say always on.
- Upstream's `acp-agents.md` says agent rows are not encrypted; `shared/e2ee-types.ts` lists them. The lessons follow the code.
- Nothing was run against a live Thunderbolt instance. Request bodies and stream values are conceptual.
- Source was read, not executed; upstream tests were not run.
- Upstream moves quickly. Pinned links stay accurate to `b9a7973` only.

## Proposed order for the rest (each a separate checkpoint, after approval)

1. **Module 2a — Agents and tools:** ACP versus MCP with real message exchanges, permissions, skills (2.5, 2.6, 2.11). Closest to the agent roadmap items.
2. **Module 2b — Context:** chat, projects, memory, search (2.2–2.4, 2.7). Needed for temporary chats and token tracking.
3. **Module 2c — Surfaces:** voice, sync, in-app browser, overview (2.1, 2.8–2.10).
4. **Module 4 — Configure:** models, authentication, provisioning. Needed for enterprise admin and cost tracking.
5. **Module 5 — Administer:** access, devices, security, with a threat-model exercise.
6. **Module 3 — Deploy:** last, because it depends on everything above; consider merging overlapping infrastructure lessons.
