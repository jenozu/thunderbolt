# RM-12 — Mini app marketplace

## Plain-language explanation
Today a deployment decides which mini apps are available. A marketplace would let people search for mini app templates themselves, or ask their agent to find one. The roadmap's example is turning an outline into slides by having the agent open a presentation editor.

## User problems addressed
- People do not know which mini apps exist or which fits a task.
- Getting a new mini app currently depends on deployment configuration.
- Agents cannot suggest a better tool for the job.

## Practical use cases
- Ask the agent to turn an outline into slides; it proposes a presentation mini app and opens it.
- Browse templates for budgeting, diagrams or forms.

## Existing Thunderbolt capabilities
- **Upstream:** a mini app registry and configuration, an SDK, a starter template and a finance sample ([mini-apps.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/mini-apps.md), [miniapps/README.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/miniapps/README.md)).
- **Upstream:** mini app approval prompts and download prompts exist in `src/mini-apps/`.
- **Not found:** discovery, a catalogue, ratings or an installation flow.
- **Planned:** template search and agent-assisted discovery (official roadmap, Q2 2027).

## Relevant competing implementations
Needs investigation.

## Technical feasibility
Needs investigation. The trust model is the central question: mini apps run third-party code in a frame with tools the model can call.

## Proposed architecture
Needs investigation.

## Dependencies and prerequisites
- Mini apps that follow your work (RM-03) for richer app integration.
- A review and signing process for third-party apps.
- Hosting for templates (possibly Thunderbolt Cloud, RM-13).

## Security, privacy and permissions
- Third-party mini apps are untrusted code; frame isolation, headers and tool approval are prerequisites (documented upstream).
- Agent-initiated discovery must not install or open apps without user approval.

## User experience considerations
Needs investigation.

## Master Harness connections

- No direct relevance identified.

## Implementation phases
Needs investigation.

## Acceptance criteria
Needs investigation.

## Testing and verification
Needs investigation.

## Prototype and demonstration opportunities
- Build a sample mini app with the public template as a learning exercise (requires local upstream build).

## Education and onboarding
- Developer tutorial: publishing a mini app template.
- User guide: finding and trusting mini apps.

## Research notes, sources and open questions
- Will templates be curated by Thunderbolt, by deployments, or open to anyone?
- How are self-hosted deployments expected to use a central marketplace?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [mini-apps.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/mini-apps.md).
