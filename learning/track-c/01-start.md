# Module 1 — Start Here

## Lesson 1.1 — What is Thunderbolt?
### Source and verification
[Introduction](https://www.thunderbolt.io/docs/); accessed 2026-12-16; live documentation, release unknown. Foundational. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
Separate the interface, the model that generates output, an agent that may act on a request, and infrastructure that stores or relays information. Thunderbolt is an open-source workspace with a native assistant and ACP-compatible external agents. The current introduction says a backend is required for sign-in and web search; do not extrapolate that every local operation needs a server. Free software does not mean free inference or hosting.
### Safe practical investigation
Draw four boxes for user, workspace, model or external agent, and storage. For a synthetic warehouse question, label which box contains the conversation and which computes a response. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
If the model changes but the workspace remains the same, which responsibilities remain with the workspace?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

### Related study
[Product identity](../session-01/01-product-identity.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 1.2 — Cost, offline behavior and data boundaries
### Source and verification
[FAQ](https://www.thunderbolt.io/docs/faq/); accessed 2026-12-16; live documentation, release unknown. Foundational. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
Distinguish licensing costs from infrastructure and model-provider bills. The FAQ describes local-first data access, network-dependent features and local-model operation. It also describes attachment files as device-local, with extracted text potentially carried into later turns; external agents may apply their own retention rules. Do not promise complete offline operation or universal confidentiality.
### Safe practical investigation
Create a three-column cost and network matrix for local model, personal provider key and managed inference. Use no credentials or paid service. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
Why might a local database still contain readable information even if server-side data is encrypted?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

### Related study
[Privacy and independence](../session-01/04-privacy-independence.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 1.3 — Diagnose the boundary before changing settings
### Source and verification
[Troubleshooting](https://www.thunderbolt.io/docs/troubleshooting/); accessed 2026-12-16; live documentation, release unknown. Intermediate. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
Separate availability of the API, configuration discovery, agent discovery, identity, synchronization and inference. Official troubleshooting lists public health/config checks and deeper token-protected probes. A healthy API does not prove an individual provider or device works. Settings are read at server startup; changing configuration may require a restart.
### Safe practical investigation
On paper, diagnose a fake case: health passes, chat fails, other devices sync. Propose read-only checks first; never expose monitoring tokens or restart production. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
What evidence would distinguish failed inference from failed authentication?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

### Related study
[Setup and model routes](../session-02/01-setup-and-model-routes.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Exercise 01 — Start Here comprehension
1. If the model changes but the workspace remains the same, which responsibilities remain with the workspace?
2. Why might a local database still contain readable information even if server-side data is encrypted?
3. What evidence would distinguish failed inference from failed authentication?
