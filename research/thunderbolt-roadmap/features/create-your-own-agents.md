# RM-05 — Create your own agents

## Plain-language explanation
Today a Thunderbolt chat is answered either by the built-in assistant or by an external agent someone has already built and connected. This roadmap item would let a person turn a task they repeat, such as a weekly status digest or a code review checklist, into a named agent of their own. The agent would show which tools and skills it relies on, and the person could start or stop it when needed.

## User problems addressed
- Repeating the same instructions, skills and tool choices at the start of many chats.
- No single place shows what a configured assistant can actually do, which makes trust and troubleshooting hard.
- Project instructions are always on for every chat in a project, while skills are per message; neither describes a reusable worker with a defined job.
- Stopping a long-running external agent is an agent-specific concern rather than a consistent product control.

## Practical use cases
- A "Release notes" agent that always loads a writing skill, reads a connected issue tracker over MCP and never browses the web.
- A team-shared "Policy assistant" granted by an administrator to one group, with a fixed instruction set and no personal skills.
- A "Research briefing" agent that combines the built-in research skill with a project and a preferred model.
- A personal "Inbox triage" agent that later becomes the unit a background trigger starts (see Background agents).

## Existing Thunderbolt capabilities
- **Available:** external agents added under Settings → Agents over the Agent Client Protocol; agents served by the deployment appear automatically ([Customize](https://www.thunderbolt.io/docs/customize/)).
- **Available:** skills are named instruction blocks with a slug, description and instructions; the assistant can load them on demand and can create or edit them with the user's review ([Skills](https://www.thunderbolt.io/docs/using/skills/)).
- **Available:** projects carry always-on instructions for every chat inside them ([Projects](https://www.thunderbolt.io/docs/using/projects/)).
- **Available:** administrators register org agents for chosen groups as Sealed (only what it came with) or Extensible (receives each member's enabled skills) ([Organization resources](https://www.thunderbolt.io/docs/admin/organization-resources/)).
- **Upstream:** the local `agents` table stores external agent rows (name, type, transport, URL, description, icon, enabled) in [src/db/tables.ts](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/src/db/tables.ts); it has no fields for instructions, skills, tools or model.
- **Upstream:** one ACP adapter per agent with many threads, a generation invariant and termination handling are described in [acp-agents.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/acp-agents.md).
- **Planned:** visible tools and skills per agent and start/stop control (official roadmap, Q1 2027).

## Relevant competing implementations
Unverified in this checkpoint; confirm current product behaviour before citing externally.
- Custom GPTs and Claude Projects package instructions with knowledge and tools for reuse; Gemini Gems do similarly.
- Agent frameworks commonly define an agent as instructions plus tools plus model, with explicit tool allowlists.
- Claude Code subagents are files declaring model, tools and disallowed tools.
- The differentiator open to Thunderbolt is provider neutrality and running the same definition against the built-in agent or an external ACP agent.

## Technical feasibility
Feasible for the built-in agent with moderate effort, because every ingredient already exists: skills, MCP connections, model rows and project instructions. The new work is a definition object that composes them and a run surface. Harder: external ACP agents choose their own model and tools at their end, so a Thunderbolt-side definition can only constrain what Thunderbolt sends (instructions, project context, skills for extensible agents), not what the external agent does internally. Preliminary rating: moderate for built-in agents; limited and agent-dependent for external agents.

## Proposed architecture
Proposed, not Thunderbolt's architecture. A versioned `AgentDefinition` record: name, purpose, instructions, referenced skill IDs, allowed connection and tool IDs, preferred model (built-in only), execution location (see Choose where your agent works), default permission policy (see Automatic command review), and owner or org scope. Runs reference a definition version so history explains which configuration produced which result. A capability summary is computed from the referenced resources rather than typed by hand, which keeps the "see which tools and skills it uses" promise accurate. Start and stop map onto the existing adapter lifecycle for external agents and onto request cancellation for the built-in agent.

## Dependencies and prerequisites
- Stable IDs for skills, connections and models across devices (already synced, except credentials which are device-local).
- A permission policy model so a definition can declare what may auto-run.
- Org resource distribution for team-shared definitions.
- Decision on whether a definition is a new synced table or an extension of existing skill or project records.

## Security, privacy and permissions
- Credentials never belong in a definition; definitions reference connections whose secrets stay device-local or server-held, as today.
- A shared definition must not silently widen access: a member running it uses only connections they or their org already hold.
- Instructions in a definition are untrusted for other users if definitions become shareable; treat imported definitions like third-party content.
- Sealed versus extensible semantics already exist for org agents and should carry over.

## User experience considerations
- Show capabilities as a readable card: tools, skills, model, where it runs, what needs approval.
- Offer "save this chat setup as an agent" from an existing conversation, mirroring how skills can be saved from chat.
- Make stop visible and immediate, and explain what partial work may already have happened (the docs already warn that a dropped external agent may have done part of the work).

## Master Harness connections

- HP-01 helps decide which steps need a model, a script or a person.
- HP-05 keeps an agent's context limited to its assignment.
- HP-03 gives agents a consistent way to return results.

## Implementation phases
1. Read-only capability summary for existing agents, skills and projects.
2. Definition schema for the built-in agent, stored and synced; run a chat from a definition.
3. Org-scoped definitions through existing admin distribution.
4. External agent support limited to what Thunderbolt controls, with clear disclosure.
5. Integration points for background triggers and command review.

## Acceptance criteria
- A definition referencing two skills and one MCP connection produces a chat that loads exactly those, verified from the request.
- The capability card matches the resources the run actually used.
- Deleting a referenced skill surfaces a broken-reference warning instead of failing silently.
- Stop cancels an in-flight run within a bounded time and records partial results.
- No credential value is stored in or exported with a definition.

## Testing and verification
Unit tests for schema validation and reference resolution; integration tests that capture outgoing requests to confirm loaded skills and tools; sync tests across two devices with device-local credentials; permission tests for org-scoped definitions; regression tests for existing skills, projects and agent pickers.

## Prototype and demonstration opportunities
- Static R3 sketch: a capability card generated from a sample definition and existing skill metadata.
- Side-by-side comparison of a hand-built chat setup versus the same setup saved as a definition, measuring setup steps.

## Education and onboarding
- Explainer: agents, skills, projects and connections and when to use each.
- Tutorial: save a repeated chat setup as an agent.
- Admin guide: sealed versus extensible agents for teams.
- Community prompt: which repeated tasks people would turn into agents first.

## Research notes, sources and open questions
- Does the roadmap intend definitions for the built-in agent only, or also wrappers around external ACP agents?
- Should definitions sync like skills, or be project-scoped?
- How should a definition interact with project instructions when both apply?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [Skills](https://www.thunderbolt.io/docs/using/skills/), [Organization resources](https://www.thunderbolt.io/docs/admin/organization-resources/), [acp-agents.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/acp-agents.md).
