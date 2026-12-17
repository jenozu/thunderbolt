# Module 03 — Core technologies
## Lesson 1.5 — MCP: access to external capabilities
### Objectives
20 minutes with Lesson 1.6 and exercise. Distinguish Model Context Protocol (MCP), Agent Client Protocol (ACP), agents and skills. Prerequisite: Module 02.
MCP specifies a way for an AI application to discover and invoke compatible external capabilities. A host coordinates one or more clients; a server publishes capabilities such as tools. Depending on protocol version and negotiated support, servers can expose resources and prompts as well. Tool definitions describe inputs; the application mediates calls. The server returns a result, which may become model context.
Example: a fictional stock lookup publishes a read-only operation with SKU as input. The assistant requests SKU A-100; the server returns quantity 7; the assistant interprets that data. A tool definition is neither permission to access every SKU nor evidence that the answer is accurate. An integration must implement authentication, authorization and validation separately.
Thunderbolt documents consuming MCP tool servers for its built-in assistant on supported models, rather than publishing its own MCP server. An external agent uses its own tools. See [Connections](https://www.thunderbolt.io/docs/using/connections).
## Lesson 1.6 — ACP, agents and skills
ACP here means Agent Client Protocol, not Agent Communication Protocol. It defines interaction between a client and a compatible agent: negotiate capabilities, establish a session, submit a prompt, receive updates and handle permission requests or cancellation where supported. The agent may orchestrate repeated inference and tool calls to pursue a task.
A skill is a reusable instruction package that guides behavior. A packing-check skill might specify what to verify and how to present exceptions. It cannot magically add a missing ERP connector, nor override permission controls. Thunderbolt documents passing enabled skills to connected external agents, but their handling is agent-dependent.
![Conceptual comparison of ACP and MCP](../../assets/diagrams/protocols.svg)
The illustration represents different protocol roles, not a guarantee that a particular adapter works.
### Worked example
A coding agent connected through ACP receives a request to write a CSV validator. Its own tools read a synthetic test file and propose an edit. In a separate built-in assistant chat, an MCP tool could look up a fictional SKU. The first route drives an agent session; the second exposes a particular capability.
### Trade-offs and misconceptions
Protocols reduce bespoke integration effort but compatibility, transport, security, permissions and implementation versions still matter. ACP is not a subscription bridge or a universal agent-to-agent scheduler. MCP is not a model. A skill is not a privilege.
### Sources
[ACP official introduction](https://agentclientprotocol.com/get-started/introduction), [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/index.mdx), [Thunderbolt Connections](https://www.thunderbolt.io/docs/using/connections). Protocol reference versions are not claims about the versions implemented by Thunderbolt.
## Exercise 01 — Protocol reasoning
1. Explain ACP and MCP to a shipping manager without using either acronym in the explanation.
2. A built-in assistant has a stock tool but an external agent cannot find it. Explain a plausible cause and how to verify it.
3. Design a packing-check skill and describe one thing it cannot do.
4. Explain why successful ACP connection does not establish which billing allowance is consumed.
## Optional discussion notes
Read the ACP v1 prompt-turn and permission sections and compare them to tool discovery in MCP. Check the upstream adapter implementation before making transport or version-specific claims.
