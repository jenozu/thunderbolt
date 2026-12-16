# Module 02 — Conversation runtime and context

## Lesson 11.3 — Trace a chat turn and state ownership
### Objectives
65 minutes with exercises. Read the architecture map and [chat runtime](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/chat-runtime.md). Understand state identity, request lifecycle and context selection.
Conversation state is stored history and metadata. View state is the selected pane, active chat, draft and scroll position. Request state tracks a particular in-flight operation, cancellation and errors. Context is the subset of instructions, messages, attachments, memories and tool results sent to the model or agent. It is not necessarily the entire database or the entire visible transcript.
A robust design assigns stable chat IDs and message IDs, associates each request with its originating chat, persists messages separately from transient streaming data and prevents one pane's cancellation from stopping another. These are design invariants, not claims about the current source. Inspect the actual upstream send path and storage schema before deciding where to enforce them.
Example: conversation A is generating an inventory summary when conversation B starts a coding task. A global mutable current-chat variable could incorrectly route B's output into A if callbacks read it after the selection changes. Capture explicit chat identity at initiation and check it when updating state.
### Investigate
Trace a synthetic send in the code: input event, chat lookup, selected provider/agent, context assembly, request, stream updates, persistence and cancellation. Note every identity passed across asynchronous boundaries. No product testing result is claimed.

## Lesson 11.4 — Compare provider abstractions, agents and tool lifecycles
A provider adapter translates a common application request into the selected endpoint's format. It may handle streaming, authentication and error normalization, but supported features and costs differ. Read [official Connections](https://www.thunderbolt.io/docs/using/connections) to distinguish built-in inference and ACP agent execution. An ACP session is not automatically the same as the application's persisted chat record.
For MCP, inspect how tools are discovered, authorized, invoked and converted into results. For ACP, inspect how the client associates session IDs, prompt turns and permission requests. Skills provide instructions rather than unrestricted tool permissions. Locate the relevant upstream adapter boundaries and record version compatibility.
A hypothetical test: two conversations use different routes. Start both with synthetic inputs, cancel one, and verify that the other's progress and selected provider remain unchanged. Record output ownership, errors, tool permissions and whether state survives reload.
### Takeaway
A new layout must respect session identity, context boundaries and provider-specific capabilities. Do not add a global orchestration layer until the actual runtime is understood.

## Exercise 01 — Apply and explain
1. Distinguish persisted history, view state, request state and model context.
2. Describe how a stale streaming callback could write to the wrong pane and how to test against it.
3. Trace a built-in inference route versus an external agent route and identify where authorization belongs.
4. Specify the code evidence you need to verify actual conversation identity and context assembly.
