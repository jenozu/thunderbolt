# Module 05 — Reference library and glossary

## Lesson 11.9 — Technical vocabulary and curated references
### Reference, not a prerequisite
Use this glossary during any track. Terms below are general unless a specific Thunderbolt document is cited.
| Term | Meaning |
|---|---|
| LLM | Large language model: a trained model that generates or transforms language-like sequences. |
| Inference | Using a trained model to produce an output. |
| Token | Encoded unit of text or other input processed by a model. |
| Context window | Limit on input and generated tokens a model can consider; exact accounting varies. |
| Model provider | Service or operator supplying an inference endpoint. |
| API | Interface describing how software components request operations and exchange data. |
| Agent | Software that coordinates steps, model calls and sometimes tools toward a goal. |
| Harness | Runtime that assembles context, manages calls and mediates agent actions. |
| Tool | Callable capability with inputs, outputs and permission constraints. |
| Skill | Reusable instructions for a workflow, not a permission grant. |
| MCP | Model Context Protocol; interface for exposing external capabilities to compatible AI applications. |
| ACP | Agent Client Protocol in this project; interface for driving compatible agents from a client. |
| Local model | Model inference executed on local hardware or a local model server. |
| Cloud model | Model inference executed on remotely operated infrastructure. |
| Local-first | Data is worked with on the device first, with possible optional synchronization. |
| Data sovereignty | Control and legal jurisdiction affecting where and how data is processed. |
| Privacy boundary | Point where information moves between devices, services, actors or trust domains. |
| End-to-end encryption | Content encrypted so intended endpoints, not an intermediary, hold the necessary decryption ability; verify scope. |
| Open-source software | Software available under a license granting use, modification and redistribution rights subject to conditions. |
| Conversation state | Persisted chat messages and metadata plus associated transient runtime state. |
| Frontend | User-facing interaction layer. |
| Backend | Server-side operations, APIs, access controls and supporting services. |
| Product positioning | How a product is framed for an audience relative to its alternatives. |
| Technical communication | Accurate explanation or instruction adapted to a reader's task and knowledge. |
| CTA | Call to action: one clear next step for a reader. |
| Community engagement | Helpful, two-way interaction with a relevant audience. |
| Baseline | Measured starting point used for a fair comparison. |
### Primary references
- [Thunderbolt homepage](https://www.thunderbolt.io/) and [official docs](https://www.thunderbolt.io/docs/) — product identity and supported routes.
- [Connections](https://www.thunderbolt.io/docs/using/connections) — MCP, ACP and integration conditions.
- [Privacy](https://www.thunderbolt.io/privacy/) and [roadmap](https://www.thunderbolt.io/roadmap/) — boundary claims and planned items.
- [Upstream repository](https://github.com/thunderbird/thunderbolt) and [architecture map](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/README.md) — source navigation and internals.
- [Release notes](https://github.com/thunderbird/thunderbolt/releases) — version-specific evidence.
- [ACP introduction](https://agentclientprotocol.com/get-started/introduction) and [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/index.mdx) — protocol roles and versions.
Consult the source register for dates and uncertainty. Verify current links and version-specific behavior when applying a reference.

## Exercise 01 — Apply and explain
1. Choose three terms you previously confused and explain them in your own words.
2. Identify a primary reference that could resolve one open product question.
3. Give one example of a general technology definition that is not itself evidence of a product capability.
