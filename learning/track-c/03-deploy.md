# Module 3 — Deploy

## Lesson 3.1 — Choose a deployment topology
### Source and verification
[Self-Hosting](https://www.thunderbolt.io/docs/self-hosting/); accessed 2026-12-16; live documentation, release unknown. Intermediate. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
The guide describes a frontend, API, PostgreSQL, PowerSync and identity provider. Requirements also names an admin service, showing that source pages may reflect different snapshots. Compose is a single-host evaluation path; Kubernetes uses a cluster and Helm; Pulumi provisions AWS infrastructure. Deployment templates do not guarantee redundancy or suitability for production.
### Safe practical investigation
Draw a conceptual stack for a fictional five-person team. Label browser, API, database, sync and identity, then annotate which services need private access. Compare single-host failure with a cluster; deploy nothing. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
Why does adding backend replicas not automatically make the database highly available?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

## Lesson 3.2 — Infrastructure requirements and failure domains
### Source and verification
[Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/); accessed 2026-12-16; live documentation, release unknown. Advanced. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
The requirements guide describes HTTPS outside localhost, PostgreSQL logical replication, PowerSync bookkeeping and resource estimates. It distinguishes embedded PGlite evaluation from a fully synchronized deployment. Reference sizing is not load-test evidence. Treat public ingress, admin API, secrets, database volumes and egress as separate control surfaces.
### Safe practical investigation
Produce a paper readiness checklist with fake hostnames and no secrets: TLS, DNS, storage, identity, database replication, outbound allowlist. Identify which assumptions need verification before a real deployment. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
Why would a working embedded database not establish that multi-device replication is available?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

## Exercise 01 — Deploy comprehension
1. Why does adding backend replicas not automatically make the database highly available?
2. Why would a working embedded database not establish that multi-device replication is available?
3. Identify one version-dependent claim and describe how to verify it without changing a production system.
