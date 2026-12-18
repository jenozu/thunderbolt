# RM-13 — Thunderbolt Cloud

## Plain-language explanation
Thunderbolt currently requires running a server for sign-in, sync and web search. Thunderbolt Cloud is a planned paid hosted service so people can use it without running their own server, with open-weight models, built-in search and sync across devices.

## User problems addressed
- Individuals and small teams cannot easily run the server stack.
- A backend is required today even for personal use (sign-in and web search).
- People want sync and search without operating infrastructure.

## Practical use cases
- An individual signs up and uses Thunderbolt across laptop and phone without self-hosting.
- A small team evaluates Thunderbolt before committing to a self-hosted deployment.

## Existing Thunderbolt capabilities
- **Available:** the FAQ states there is no paid or hosted version currently ([FAQ](https://www.thunderbolt.io/docs/faq/)).
- **Available:** the docs state a backend is currently required for sign-in and web search ([Introduction](https://www.thunderbolt.io/docs/)).
- **Upstream:** managed inference with prices, allowances and confidential inference; a hosted agent; encrypted sync through PowerSync ([managed-inference.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/managed-inference.md)).
- **Available:** published desktop and mobile builds point at the public service, according to the docs ([Apps and sync](https://www.thunderbolt.io/docs/using/apps-and-sync/)).
- **Planned:** a paid hosted service with open-weight models, search and sync (official roadmap, Q2 2027).

## Relevant competing implementations
Needs investigation.

## Technical feasibility
Needs investigation. Internal service plans are not public; this project should not speculate about Thunderbolt's hosting architecture.

## Proposed architecture
Not proposed. Thunderbolt Cloud is an internal business and infrastructure decision; independent proposals would be speculative.

## Dependencies and prerequisites
- Token and cost tracking (RM-02) for paid usage transparency.
- Background agents (RM-08) may depend on a hosted runner.

## Security, privacy and permissions
- End-to-end encrypted sync is documented as always on; how hosted search and models interact with that promise is an open question.

## User experience considerations
Needs investigation.

## Master Harness connections

- No direct relevance identified.

## Implementation phases
Not applicable for independent work.

## Acceptance criteria
Not applicable for independent work.

## Testing and verification
Not applicable for independent work.

## Prototype and demonstration opportunities
- Not recommended. Contribute instead through education: a clear comparison of self-hosting and hosted usage once the service exists.

## Education and onboarding
- Comparison guide: self-hosted versus hosted, after launch.
- Getting-started tutorial for the hosted service, after launch.

## Research notes, sources and open questions
- Which features will differ between hosted and self-hosted?
- How will hosted search preserve the privacy positioning?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [FAQ](https://www.thunderbolt.io/docs/faq/), [managed-inference.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/managed-inference.md).
