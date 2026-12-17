# Module 3 — Deploy

## Lesson 3.1 — Choose a deployment topology
### Source and verification
[Self-Hosting](https://www.thunderbolt.io/docs/self-hosting/); accessed 2026-12-16; live documentation, release unknown. Intermediate. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
The current self-hosting and requirements guides both distinguish the frontend, main API, private admin server, PostgreSQL, PowerSync and identity provider. The FAQ's shorter component list omits the admin server; prefer the detailed deployment pages when drawing the network. Compose is a single-host evaluation path; Kubernetes uses a cluster and Helm; Pulumi provisions AWS infrastructure. Deployment templates do not guarantee redundancy or suitability for production.
### Safe practical investigation
Draw a conceptual stack for a fictional five-person team. Label browser, API, database, sync and identity, then annotate which services need private access. Compare single-host failure with a cluster; deploy nothing. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
Why does adding backend replicas not automatically make the database highly available?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

### Intermediate — service boundaries
The web client is the interface, the main API coordinates sign-in and service requests, the private admin server manages organization controls, PostgreSQL stores backend records, PowerSync replicates eligible data and the identity provider authenticates users. Stateless service replicas and persistent state have different availability requirements. Use the [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/) guide for the target-specific network and database prerequisites.
![Conceptual service topology, with a separate private admin surface](../../assets/diagrams/doc-deployment.svg)
Documentation-derived architecture. The diagram is a learning model, not a firewall configuration.
### Safety
Bundled identity-provider configurations are for evaluation. Rotate published defaults before exposure and choose a supported production identity setup; do not treat the demo identity provider as a durable production account store.

### Related study
[Source, licensing and architecture](../track-b/01-source-licensing-and-architecture.md) — related introductory or engineering context, not a claim of equivalent coverage.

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

### Related study
[Source, licensing and architecture](../track-b/01-source-licensing-and-architecture.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 3.3 — Single-host services and safe evaluation
### Source and verification
[Docker Compose](https://www.thunderbolt.io/docs/self-hosting/docker-compose/); reviewed 2026-12-16; live unversioned documentation. Intermediate. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
Compose coordinates the frontend, API, admin API, PostgreSQL, sync and identity containers on one host. Dependencies and persistent volumes matter more than whether an individual container starts. The guide publishes evaluation defaults and warns they must be rotated before broader access. The admin service is loopback-bound by the supplied example; a deployed configuration still requires review.
### Practical investigation (conceptual)
Make a paper map of six containers. Assign fictional hostnames and separate browser-facing, internal database and administrator-only routes. Identify persistent storage and startup dependencies. Do not deploy. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why is a successful local evaluation insufficient evidence of safe public access?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Source, licensing and architecture](../track-b/01-source-licensing-and-architecture.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 3.4 — Helm, ingress, replicas and persistent state
### Source and verification
[Kubernetes](https://www.thunderbolt.io/docs/self-hosting/kubernetes/); reviewed 2026-12-16; live unversioned documentation. Advanced. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
Kubernetes schedules workloads; Helm packages their deployment declarations. The documented chart needs a maintained ingress controller and persistent storage. It supports scaling several stateless components but constrains bundled database, identity and sync replicas. Resource requests and version pinning need review. A service replica count cannot solve every failure domain.
### Practical investigation (conceptual)
Draw a hypothetical cluster with two stateless API pods and one database. Simulate API pod loss versus database loss on paper. Identify how readiness, ingress and storage affect recovery. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why might blindly scaling a stateful identity or sync component cause problems rather than improve availability?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Source, licensing and architecture](../track-b/01-source-licensing-and-architecture.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 3.5 — Infrastructure as code and cloud responsibility
### Source and verification
[AWS with Pulumi](https://www.thunderbolt.io/docs/self-hosting/pulumi/); reviewed 2026-12-16; live unversioned documentation. Advanced. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
Pulumi describes resources as code and records deployment state. Thunderbolt documents Fargate and EKS targets, different persistent storage choices and a shared network topology. EKS installs the Helm chart and uses chart values for many settings. A managed compute service is not a fully managed application or a highly available database. Cloud resources incur cost even without inference.
### Practical investigation (conceptual)
Compare two hypothetical architecture plans, one on managed containers and one on a Kubernetes cluster. List network, storage, DNS, secrets, logging and idle-cost responsibilities. Do not create resources. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why can changing a Fargate-specific variable fail to change an EKS deployment?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Source, licensing and architecture](../track-b/01-source-licensing-and-architecture.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 3.6 — Anonymous hosted agent and isolation
### Source and verification
[Public agent on Render](https://www.thunderbolt.io/docs/self-hosting/public-agent/); reviewed 2026-12-16; live unversioned documentation. Advanced. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
The documented public-agent blueprint separates web, API and its own PostgreSQL without synchronization for anonymous users. It offers a restricted chat-focused experience and relies on configuration to select the hosted agent. Anonymous use changes the abuse and cost threat model: separate provider credentials, usage limits and isolated analytics reduce blast radius. Never repurpose a production credential for an experiment.
### Practical investigation (conceptual)
Design a fictional trade-show demo that answers only questions about synthetic product manuals. Identify separate data, credentials, rate limits and shutdown controls. Do not deploy or expose a public endpoint. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why is removing sign-in a cost and abuse-control decision, not merely a user-interface choice?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Source, licensing and architecture](../track-b/01-source-licensing-and-architecture.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 3.7 — Version pinning, migrations and rollback
### Source and verification
[Upgrading](https://www.thunderbolt.io/docs/self-hosting/upgrading/); reviewed 2026-12-16; live unversioned documentation. Advanced. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
An application image rollback is not a database rollback. The upgrading guide warns of automatic schema changes and separate identity-provider state. Even version tags may be republished; record image digests for reproducibility. Review the changelog, version alignment and client compatibility before upgrading, and test recovery against a backup in an isolated environment.
### Practical investigation (conceptual)
Given a fake version A to B migration that adds a required database field, write a preflight checklist and recovery decision tree. Describe evidence needed to restore safely; execute no upgrade. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why might restarting the old container image after a migration leave the application broken?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Source, licensing and architecture](../track-b/01-source-licensing-and-architecture.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 3.8 — Recovery scope and encrypted state
### Source and verification
[Backup and Restore](https://www.thunderbolt.io/docs/self-hosting/backup-and-restore/); reviewed 2026-12-16; live unversioned documentation. Advanced. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
The backup guide assigns backup scheduling to the operator. Application data, configuration secrets and identity-provider state have separate recovery needs; sync bookkeeping is derived. Encrypted content and corresponding key/device metadata must be restored coherently. A server backup cannot recover device-only attachments or personal provider keys. An encrypted backup still needs a recovery path and retention policy.
### Practical investigation (conceptual)
Make a synthetic recovery matrix for a lost device, failed database and compromised identity provider. Define what each backup contains, recovery prerequisites, and a non-destructive restore rehearsal on paper. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why would restoring only chat tables fail to restore readable encrypted history?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Source, licensing and architecture](../track-b/01-source-licensing-and-architecture.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 3.9 — Liveness, readiness and dependency probes
### Source and verification
[Monitoring](https://www.thunderbolt.io/docs/self-hosting/monitoring/); reviewed 2026-12-16; live unversioned documentation. Advanced. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
A shallow health endpoint shows that the API responds; deep checks separately test database, synchronization, email and model routes. The guide requires a monitoring credential for deeper probes, and model checks make actual requests. Monitoring should distinguish unavailable, unauthorized, unconfigured and slow dependencies. A green dashboard is only as informative as the checks behind it.
### Practical investigation (conceptual)
Given synthetic statuses: API healthy, DB healthy, sync timeout, model not configured, propose a prioritized diagnosis and what not to log. Use no live probes or keys. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why should a monitoring system avoid treating every non-200 response as the same outage?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Source, licensing and architecture](../track-b/01-source-licensing-and-architecture.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Exercise 01 — Deploy comprehension
1. Why does adding backend replicas not automatically make the database highly available?
2. Why would a working embedded database not establish that multi-device replication is available?
3. Identify one version-dependent claim and describe how to verify it without changing a production system.
4. Why is a successful local evaluation insufficient evidence of safe public access?
5. Why might blindly scaling a stateful identity or sync component cause problems rather than improve availability?
6. Why can changing a Fargate-specific variable fail to change an EKS deployment?
7. Why is removing sign-in a cost and abuse-control decision, not merely a user-interface choice?
8. Why might restarting the old container image after a migration leave the application broken?
9. Why would restoring only chat tables fail to restore readable encrypted history?
10. Why should a monitoring system avoid treating every non-200 response as the same outage?
