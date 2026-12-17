# Module 5 — Administer

## Lesson 5.2 — Device trust, revocation and recovery
### Source and verification
[Devices and Accounts](https://www.thunderbolt.io/docs/admin/devices/); accessed 2026-12-16; live documentation, release unknown. Advanced. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
The FAQ describes device approval and revocation, including the important distinction between cutting off future synchronization and wiping an offline device. Account deletion and retention of server backups are different operations. Recovery depends on the keys and recovery method applicable to the deployment; the FAQ mentions an enterprise escrow option.
### Safe practical investigation
Create a synthetic lost-laptop incident scenario. Separate revoking the device, protecting future data, managing an offline local copy and checking backup retention. Do not execute account deletion or device revocation. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
Why is revoking an offline device not a reliable remote wipe?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

## Lesson 5.3 — Encryption and trust boundaries
### Source and verification
[Security and Privacy](https://www.thunderbolt.io/docs/admin/security-and-privacy/); accessed 2026-12-16; live documentation, release unknown. Advanced. Desk research only; not personally tested. Related sources: [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/). Review exact claims before publication.
### Learning objectives
- Explain the concept and distinguish it from related system responsibilities.
- Identify trust boundaries, configuration dependencies and evidence needed for verification.
### Explanation and technical deep dive
The current introduction describes optional E2EE, while the FAQ and self-hosting overview describe it as always on. This discrepancy must be reconciled against a pinned release before publishing a guarantee. Encryption at rest or in sync is not the same as inference confidentiality: an AI model or external agent may receive plaintext input. Metadata, local device access, exports, external services and key recovery require separate analysis.
### Safe practical investigation
Draw a threat model for fictional sensitive inventory data. Label device, sync server, provider and agent boundaries, then mark unknowns rather than assuming encryption applies to everything. Prerequisite: read the source; expected outcome: a labelled paper model and unresolved questions. Verify by comparing each connection or statement to the source. If a claim cannot be corroborated, mark it unknown. No paid services or real business data.
### Assessment
Which evidence would justify a claim that an administrator cannot read a particular field, and which parts of the system could still process its plaintext?
### Educational opportunity
Draft an explainer for a technical learner using your synthetic example. Verify behavior firsthand before recording or publishing.

## Exercise 01 — Administer comprehension
1. Why is revoking an offline device not a reliable remote wipe?
2. Which evidence would justify a claim that an administrator cannot read a particular field, and which parts of the system could still process its plaintext?
3. Identify one version-dependent claim and describe how to verify it without changing a production system.
