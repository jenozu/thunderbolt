# Module 4 — Configure

## Lesson 4.1 — Runtime settings, build settings and administrative boundaries
### Source and verification
[Configuration](https://www.thunderbolt.io/docs/self-hosting/configuration/); reviewed 2026-12-16; live unversioned documentation. Advanced. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
The settings reference describes environment variables validated when the API starts, alongside frontend build configuration. Public app/API URLs influence redirects; identity and sync secrets have different purposes. The admin API runs separately and should remain on a private network. A setting that enables a feature is not sufficient proof of a working dependency or secure deployment.
### Practical investigation (conceptual)
Make a fictional configuration matrix with columns purpose, runtime/build scope, secret/nonsecret, dependency, verification and restart/rebuild. Use placeholders, never real values. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why can changing a runtime environment variable fail to change a frontend setting baked into an existing image?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Source, licensing and architecture](../track-b/01-source-licensing-and-architecture.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 4.2 — OIDC, SAML and sign-in sessions
### Source and verification
[Authentication](https://www.thunderbolt.io/docs/self-hosting/authentication/); reviewed 2026-12-16; live unversioned documentation. Advanced. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
Authentication proves identity, not automatic authorization to every operation. OIDC generally uses an identity provider and token claims; SAML exchanges signed assertions. Thunderbolt documents these SSO options and email-code sign-in as a separate primary mode, with frontend build mode and backend settings aligned. Existing identity-provider realms can retain old settings across upgrades. Public issuer and internal discovery addresses have separate roles.
### Practical investigation (conceptual)
Draw a conceptual redirect from browser to fictional identity provider, callback to app API and session issuance. Mark trust validation and user access checks; use no real issuer or client secret. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why would a correct login page not prove the callback, session or organization access policy is working?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Foundational — three separate decisions
Authentication establishes who is signing in. Authorization decides which operation that authenticated identity may perform. Provisioning creates or changes account records and can happen before the first login. The identity provider and the application may each hold a session; signing out of the application does not necessarily end the provider session. Avoid matching accounts solely by a mutable email address.
![Sign-in trust flow and distinct provisioning path](../../assets/diagrams/doc-identity.svg)
General conceptual explanation based on the Authentication and Provisioning guides; actual issuer, claims and policy depend on configuration.

### Related study
[Privacy and independence](../session-01/04-privacy-independence.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Lesson 4.3 — Provisioning and stable identity matching
### Source and verification
[Provisioning (SCIM)](https://www.thunderbolt.io/docs/self-hosting/provisioning/); reviewed 2026-12-16; live unversioned documentation. Advanced. Desk review; no firsthand tests. Related: [official index](https://www.thunderbolt.io/docs/) and earlier lessons in this category.
### Learning objectives
- Explain the relevant components, responsibilities and practical trade-offs.
- Recognize configuration-dependent behavior and identify evidence needed for verification.
### Technical explanation
SCIM is a general standard for exchanging identity lifecycle records; it is separate from interactive SSO. Thunderbolt documents connection-scoped identifiers and matching a provisioned external ID to an SSO claim, not relying on email. Suspension, deletion and reactivation differ; removal may revoke access without deleting account data. The documentation distinguishes provider mappings derived from vendor docs from a tested Keycloak configuration.
### Practical investigation (conceptual)
Model three fictional employees joining, changing email, being suspended and leaving. Map immutable IDs to SSO claims and describe the expected lifecycle without invoking any administrative API. Prerequisite: read the linked source and the earlier foundation lessons if unfamiliar. Expected observation: a reasoned model with explicit assumptions. Verify each product-specific claim against the source and record any mismatch as unknown. No paid infrastructure, real data or credentials.
### Knowledge check
Why is matching provisioned accounts by mutable email potentially unsafe, and why is SCIM deletion not necessarily deletion of stored data?
### Educational content opportunity
Develop a technical explainer based on the synthetic scenario, separating documented behavior from general principles and any later hands-on evidence.

### Related study
[Privacy and independence](../session-01/04-privacy-independence.md) — related introductory or engineering context, not a claim of equivalent coverage.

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

### Related study
[Setup and model routes](../session-02/01-setup-and-model-routes.md) — related introductory or engineering context, not a claim of equivalent coverage.

## Exercise 01 — Configure comprehension
1. How could a chat that once used a confidential model later expose its context to a standard provider?
3. Identify one version-dependent claim and describe how to verify it without changing a production system.
2. Explain how you would design a safe, synthetic demonstration.
4. Why can changing a runtime environment variable fail to change a frontend setting baked into an existing image?
5. Why would a correct login page not prove the callback, session or organization access policy is working?
6. Why is matching provisioned accounts by mutable email potentially unsafe, and why is SCIM deletion not necessarily deletion of stored data?
