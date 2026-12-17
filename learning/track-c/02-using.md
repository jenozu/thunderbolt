# Module 2 — Using Thunderbolt

## Lesson 2.3 — Project instructions and cross-chat context
### Source and verification
[Projects](https://www.thunderbolt.io/docs/using/projects/); accessed 2026-12-16; live documentation, release unknown. Intermediate. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
A project supplies persistent instructions to its chats. Customize describes cross-chat retrieval as an explicit search tool, with keyword matching; it does not describe automatic inclusion of every transcript or a shared project file collection. A project is therefore a context boundary, not a guarantee that every answer has seen every earlier conversation.
### Safe practical investigation
Design a synthetic inventory project with instructions to use fake SKU data. Write two hypothetical chats, then compare exact keyword searches with paraphrases. Treat expected results as hypotheses until personally tested. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
Why is project membership insufficient evidence that an assistant read an earlier chat?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

## Lesson 2.5 — Reusable instructions and skill discovery
### Source and verification
[Skills](https://www.thunderbolt.io/docs/using/skills/); accessed 2026-12-16; live documentation, release unknown. Intermediate. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
Customize documents a name, slash-command slug, description and instructions. The description is used to decide relevance; the body is loaded when selected. A skill is an instruction bundle, not automatically a network connection or executable application. The built-in assistant and external agents may handle the instructions differently.
### Safe practical investigation
Draft a fake cycle-count summary skill with a precise description and constraints: synthetic data only, no write actions. Compare a vague description with a specific one. Do not claim a model will always select it. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
How would you distinguish a skill not being selected from a skill being selected but ignored?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

## Lesson 2.6 — MCP tools versus ACP agents
### Source and verification
[Connections](https://www.thunderbolt.io/docs/using/connections/); accessed 2026-12-16; live documentation, release unknown. Advanced. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
General conceptual model: an MCP host manages client connections to servers; capability discovery can expose tools, resources and prompts, but supported capabilities depend on the implementation. A tool definition describes inputs, and a call returns a result or error. Authentication identifies access, whereas approval and server-side authorization constrain actions; a model request is not permission. Thunderbolt documents consuming MCP tools in built-in-assistant chats with tool-capable models, not hosting an MCP server. Its HTTP/SSE and peer-to-peer paths have distinct reachability and credential rules. Local command servers require a bridge rather than direct command import. ACP instead connects the interface to an external agent; that agent brings its own model and tools. Do not infer that every protocol capability or approval mechanism is implemented. Source-code and official protocol revision verification remain pending.
### Safe practical investigation
Design a read-only fake inventory MCP tool with an SKU argument and a synthetic quantity result. Draw the tool request/result path, then contrast with an ACP agent that edits a toy repository. Identify where authorization and errors belong; do not connect a real ERP. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
Why would an MCP server configured for the native assistant not necessarily be available to an external ACP agent?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

![Conceptual MCP tool and ACP agent routes](../../assets/diagrams/doc-mcp-acp.svg)
General conceptual explanation, with Thunderbolt-specific route distinctions from Connections. Not a verified source-code architecture.

## Lesson 2.9 — Device-first storage and synchronization
### Source and verification
[Apps and Sync](https://www.thunderbolt.io/docs/using/apps-and-sync/); accessed 2026-12-16; live documentation, release unknown. Advanced. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
The introduction and FAQ describe local database reads/writes and optional cross-device synchronization. The FAQ describes most-recent-change conflict handling, device approval, and attachment exceptions. Sync is a replication process, not inference, and offline changes can remain only on the originating device until connectivity returns. Encryption wording differs across official pages; do not claim it is universally mandatory or optional without a pinned release.
### Safe practical investigation
Sketch two synthetic devices editing a project title while disconnected. Identify the evidence needed to determine the winning edit and which records never synchronize. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
Why does successful synchronization not prove that a provider never received the prompt?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

## Lesson 2.11 — Model, agent, skill and preference customization
### Source and verification
[Customize](https://www.thunderbolt.io/docs/customize/); accessed 2026-12-16; live documentation, release unknown. Intermediate. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
The customization reference separates user-added models, external agents, skills, connections and preferences. A personal key stays device-local; proxy routing can still forward it. Some settings sync while others are device-specific. Browser reachability differs from desktop/mobile; a passing connection check need not demonstrate reachability through a later proxy route.
### Safe practical investigation
Make a synthetic configuration sheet marking model, agent, skill, connection, credential and preference separately. Compare what a user controls with what a deployment operator controls. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
Why is changing a model different from switching the agent answering the conversation?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

## Exercise 01 — Using Thunderbolt comprehension
1. Why is project membership insufficient evidence that an assistant read an earlier chat?
2. How would you distinguish a skill not being selected from a skill being selected but ignored?
3. Why would an MCP server configured for the native assistant not necessarily be available to an external ACP agent?
4. Why does successful synchronization not prove that a provider never received the prompt?
5. Why is changing a model different from switching the agent answering the conversation?
