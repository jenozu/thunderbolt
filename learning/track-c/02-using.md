# Module 2 — Using Thunderbolt

## Lesson 2.1 — Navigate the workspace by responsibility
### Source and verification
[Overview](https://www.thunderbolt.io/docs/using/); reviewed 2026-12-16; live unversioned documentation. Foundational. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
A conversation remembers its selected agent and, for the native assistant, its model. Projects group conversations and durable instructions; skills supply reusable instructions; connections expose additional tools. The Using overview distinguishes these controls from one another and documents follow-ups rather than editing a sent message or regenerating a successful response.
### Practical investigation (conceptual)
For a fake order-entry workflow, choose the appropriate surface for standing instructions, one-off conversation, reusable formatting, and external lookup. Explain why a project is not itself a tool. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Which settings affect the built-in assistant only, and why might they not affect an external agent?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Product ecosystem](../session-01/02-product-ecosystem.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 2.2 — Chat context, attachments and model switching
### Source and verification
[Chat](https://www.thunderbolt.io/docs/using/chat/); reviewed 2026-12-16; live unversioned documentation. Foundational. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
The Chat page describes per-conversation model/agent selection, history shared on switching agents, and client-side document extraction. For scans without a text layer, the documented extraction path lacks OCR. Older attached documents are represented by extracted text rather than retransmitting original bytes each time. File handling varies by capability; a provider or agent still receives input. The current Chat and FAQ both describe attachment-inclusive data exports. The pinned upstream export format distinguishes ZIP v2, which includes referenced local attachments unless excluded, from legacy JSON v1, which does not. A single-chat archive contains identifying account metadata and tool results. A full backup may contain credentials in plaintext; never share one as an ordinary support artifact.
### Practical investigation (conceptual)
Create two harmless text files and a pretend scanned PDF. Predict what information the assistant could access, then plan a test using a personal instance only. Record results yourself; never use customer documents. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why could switching an agent change the privacy boundary even when the chat interface looks unchanged?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Export and import are different from synchronization
A v2 Thunderbolt ZIP can contain attachments available on the originating device; v1 JSON does not. Exporting and transferring a file creates another copy outside sync. Use a synthetic archive to check the include-attachments option and inspect the preview, not your actual private archive. Upstream's [export format](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/internals/architecture/export-format.md) describes both formats and opt-out.
The upstream-only [ChatGPT import guide](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/using/import-chatgpt.md) describes a separate importer for ZIP/JSON: it maps selected conversation branches and readable messages into new chats, omitting alternate branches and unsupported content; ZIP attachments must be present. Re-importing may create duplicates. The public web route was not accessible on review. Treat this as source-repository documentation, not confirmation of a released feature. The [adapter type](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/src/lib/conversation-import/types.ts) separates parsing and persistence. Do not import a real ChatGPT account backup for a demonstration.
### Misconception
An imported chat is not necessarily a complete reproduction of every branch or attachment. Compare the preview and imported synthetic sample before relying on it.

### Related study
[Conversation runtime and context](../track-b/02-conversation-runtime-and-context.md) — related introductory or engineering context, not a claim of equivalent coverage.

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

### Related study
[Conversation runtime and context](../track-b/02-conversation-runtime-and-context.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 2.4 — Saved memory versus conversation retrieval
### Source and verification
[Memory](https://www.thunderbolt.io/docs/using/memory/); reviewed 2026-12-16; live unversioned documentation. Intermediate. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
The Memory guide distinguishes a compact shared text record from searching prior conversations. The latter uses the local keyword index rather than semantic similarity; deleted chats are excluded. The settings are independent, and project retrieval has its own scope. A model without tools may receive saved memory but cannot update it or retrieve chats. Compaction can discard details; the guide describes a reviewable manual compact option.
### Practical investigation (conceptual)
Invent a preference for fictional metric measurements and an earlier order-number discussion. Specify which belongs in durable memory and which should be retrieved from history. Plan a harmless search with alternate wording. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why can a model know a stored preference yet fail to recall a past discussion?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Conversation runtime and context](../track-b/02-conversation-runtime-and-context.md) — related introductory or engineering context, not a claim of equivalent coverage.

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

### Related study
[Core technologies](../session-01/03-core-technologies.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 2.6 — MCP tools versus ACP agents
### Source and verification
[Connections](https://www.thunderbolt.io/docs/using/connections/); accessed 2026-12-16; live documentation, release unknown. Advanced. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
General conceptual model: an MCP host manages client connections to servers; capability discovery can expose tools, resources and prompts, but supported capabilities depend on the implementation. A tool definition describes inputs, and a call returns a result or error. Authentication identifies access, whereas approval and server-side authorization constrain actions; a model request is not permission. Thunderbolt documents consuming MCP tools in built-in-assistant chats with tool-capable models, not hosting an MCP server. Its HTTP/SSE and peer-to-peer paths have distinct reachability and credential rules. Local command servers require a bridge rather than direct command import. ACP instead connects the interface to an external agent; that agent brings its own model and tools. Do not infer that every protocol capability or approval mechanism is implemented. The general protocol descriptions below use MCP specification 2025-11-25 and ACP v1; these are reference versions, not a claim about the exact versions negotiated by installed Thunderbolt clients.
### Safe practical investigation
Design a read-only fake inventory MCP tool with an SKU argument and a synthetic quantity result. Draw the tool request/result path, then contrast with an ACP agent that edits a toy repository. Identify where authorization and errors belong; do not connect a real ERP. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
Why would an MCP server configured for the native assistant not necessarily be available to an external ACP agent?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

![Conceptual MCP tool and ACP agent routes](../../assets/diagrams/doc-mcp-acp.svg)
General conceptual explanation, with Thunderbolt-specific route distinctions from Connections. Not a verified source-code architecture.

### Intermediate — MCP lifecycle (general protocol)
The [MCP specification 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25) defines JSON-RPC request/response messages and notifications. A host creates a client for a server; initialization negotiates protocol version and capabilities. A client can ask for tool descriptions through tools/list, then invoke tools/call with a name and arguments. A result can contain content or signal a tool error; a transport/protocol failure is a different kind of failure. The server may also offer resources and prompts, but clients choose which capabilities they consume. Streamable HTTP and stdio are standard transports; the older HTTP/SSE transport is a compatibility path. OAuth-based authorization is relevant to HTTP servers that require it; local process trust and server-side permissions still matter.
### Advanced — Thunderbolt implementation, pinned source observation
The [transport factory](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/src/lib/mcp-transport.ts) explicitly selects HTTP, legacy SSE or iroh peer transport; HTTP/SSE routing distinguishes web proxy and native direct requests. The proxy session credential and upstream tool credential have different recipients. The [tool adapter](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/shared/agent-core/mcp-tools.ts) converts AI-SDK schemas and output into the in-browser Pi harness representation and treats tool errors separately. This is evidence for the observed source revision, not a runtime verification or proof of full MCP compliance.
The [ACP v1 protocol](https://agentclientprotocol.com/protocol/v1/overview) concerns a client and agent, with initialization, session setup, a prompt turn, updates, permission requests and cancellation. Thunderbolt's [ACP adapter](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/src/acp/acp-adapter.ts) describes an initialized connection shared across per-thread sessions, with resume/load/new fallback and updates dispatched by session ID. The external agent's execution environment controls its tools and model configuration. A session ID is not authorization; approval, tool scope and process permissions remain distinct. The current Connections guide describes inline permission requests for agent actions. No claim is made that every agent or protocol capability works.
### D02 transfer task
Explain why a read-only inventory lookup should use an MCP tool while a coding agent that manages its own session uses ACP. State one permission boundary and one failure mode for each. Then verify one supported agent on your own account as part of Session 2 without incurring charges. This conceptual exercise does not replace the required firsthand evidence.

### Related study
[Explain complex technology](../session-04/01-explain-complex-technology.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 2.7 — Local indexing and command discovery
### Source and verification
[Search and the Command Palette](https://www.thunderbolt.io/docs/using/search/); reviewed 2026-12-16; live unversioned documentation. Foundational. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
The documented palette searches local indexed content and runs navigation commands. It ranks titles above matching body text, and matches terms rather than embedding similarity. It excludes credentials but indexes connection URLs, so placing secrets in URLs is unsafe. It finds only records present on that device and does not index attachments or tool results.
### Practical investigation (conceptual)
Create a paper index of three fake shipment chats. Compare a prefix query, a paraphrase, and a query containing two terms. Explain how incomplete sync affects the result set. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
What is the difference between a search failing to match and the underlying record being absent?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Conversation runtime and context](../track-b/02-conversation-runtime-and-context.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 2.8 — Speech-to-text, inference and text-to-speech
### Source and verification
[Voice](https://www.thunderbolt.io/docs/using/voice/); reviewed 2026-12-16; live unversioned documentation. Intermediate. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
Voice has distinct speech transcription, ordinary chat inference, and speech synthesis stages. The guide describes a clip sent after an utterance, cancellation when the speaker interrupts, and separate custom speech-provider settings as a preview. The default speech service needs the relevant backend provider configuration. A custom endpoint has its own network, browser security and credential boundaries.
### Practical investigation (conceptual)
Diagram a hypothetical spoken request to summarize a fake order list. Mark the audio, transcript and spoken response as different data types. Predict how a failed speech endpoint differs from a failed chat model. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why might typed chat work while voice fails, even when both use the same selected chat model?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Integrations and evidence](../session-02/02-integrations-and-evidence.md) — related introductory or engineering context, not a claim of equivalent coverage.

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

### Advanced — trust and synchronization
A sync service replicates selected records; a local database is still the immediate read/write source. Keys for encrypted fields are distinct from credentials used to authenticate a sync request. The [E2EE architecture](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/internals/architecture/e2e-encryption.md) describes the account key and data-key hierarchy. See Track C 5.3 for privacy exceptions. Revocation does not guarantee offline data erasure.
![Device, sync service and server database with separate inference route](../../assets/diagrams/doc-sync.svg)
Documentation-derived conceptual architecture; not a claim about all deployments.

### Related study
[Privacy and independence](../session-01/04-privacy-independence.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 2.10 — Embedded browser is a distinct trust boundary
### Source and verification
[In-App Browser](https://www.thunderbolt.io/docs/features/webview/); reviewed 2026-12-16; live unversioned documentation. Intermediate. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
The browser panel is experimental, tested on macOS with Windows expected but not validated in the source, and absent on Linux. It opens one item in an isolated browsing session and connects to the website directly, not through the model/MCP relay. A private session does not hide the network address or make sign-in safe; the guide recommends using a normal browser for sensitive pages.
### Practical investigation (conceptual)
Draw a conversation beside a public documentation page. Identify which traffic goes to the page origin versus the AI provider. Compare a normal browser tab and panel without logging in. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why does a fresh cookie session not imply network anonymity?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Source, licensing and architecture](../track-b/01-source-licensing-and-architecture.md) — related introductory or engineering context, not a claim of equivalent coverage.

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

### Related study
[Setup and model routes](../session-02/01-setup-and-model-routes.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Exercise 01 — Using Thunderbolt comprehension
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
