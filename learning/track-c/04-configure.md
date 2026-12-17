# Module 4 — Configure

## Lesson 4.4 — Inference routes and billing boundaries
### Source and verification
[Models](https://www.thunderbolt.io/docs/self-hosting/models/); accessed 2026-12-16; live documentation, release unknown. Intermediate. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
The FAQ and Customize distinguish local endpoints, user-key providers and deployment-managed models. Managed spend allowances are not a cap on personal provider-key spending. Desktop/mobile normally connect directly; browser and proxy routes differ, with documented exceptions for local models. Confidential inference is a per-request property and does not imply all conversation history remains protected when switching models.
### Safe practical investigation
Make a paper flow diagram of a synthetic chat routed to a local model, a cloud provider and a managed model. Mark potential bill payer and who can read the prompt for each; avoid sending requests. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
How could a chat that once used a confidential model later expose its context to a standard provider?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

## Exercise 01 — Configure comprehension
1. How could a chat that once used a confidential model later expose its context to a standard provider?
3. Identify one version-dependent claim and describe how to verify it without changing a production system.
2. Explain how you would design a safe, synthetic demonstration.
