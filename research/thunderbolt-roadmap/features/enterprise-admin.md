# RM-01 — Enterprise admin

## Plain-language explanation
When a new person joins a team that uses Thunderbolt, they should sign in and find everything ready: the right access, the right sign-in method, and the models and agents the team uses. This roadmap item gives administrators the controls to make that happen.

## User problems addressed
- New members otherwise configure models, agents and connections by themselves, device by device.
- Administrators need one place to control access, sign-in and shared resources.
- Organisations need an audit trail of administrative changes.

## Practical use cases
- A new hire signs in through company SSO and immediately sees the approved models and agents.
- An administrator grants a specialised agent to one group only.
- An administrator turns off personal models for a regulated team.

## Existing Thunderbolt capabilities
- **Available:** admin documentation covers users and access, organization resources, devices, and security and privacy ([Users and access](https://www.thunderbolt.io/docs/admin/users-and-access/), [Organization resources](https://www.thunderbolt.io/docs/admin/organization-resources/)).
- **Available:** sign-in by emailed code, OIDC or SAML, with approved domains, invitations and a waitlist.
- **Available:** org connections, models with prices and visibility, org skills, agents granted to groups, three policies (personal models, personal agents, built-in agent) and an audit log.
- **Upstream:** admin screens for agents, audit log, domains, groups, identity providers, members, org connections, org models, org skills and sign-in methods exist under `admin/screens/`; the `admin/` directory is UNLICENSED, license TBD ([LICENSING.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/LICENSING.md)).
- **Upstream:** identity documentation covers roles, SCIM, audit and permanent purge ([identity-and-access.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/identity-and-access.md)).
- **Planned:** working setup from first sign-in, access, sign-in methods, and team-wide models and agents (official roadmap, Q4 2026).

## Relevant competing implementations
Needs investigation. Compare onboarding flows of enterprise AI workspaces before drawing conclusions.

## Technical feasibility
Much of this item already appears implemented in source and documented. The remaining gap, if any, is likely onboarding polish and first-run experience. This needs confirmation against the released app rather than the source alone.

## Proposed architecture
Needs investigation. No proposal until the remaining gap is identified. Note: contributions here would touch UNLICENSED code; any work must respect that boundary.

## Dependencies and prerequisites
- Identity provider configuration and SCIM provisioning (documented).
- Org resource distribution (documented).

## Security, privacy and permissions
- Agent grants control visibility and relaying, not network reachability; the docs advise protecting private agents at the agent itself.
- Audit log retention and actor attribution are documented upstream.

## User experience considerations
Needs investigation. Requires a hands-on admin walkthrough on a test deployment.

## Master Harness connections

- Limited relevance. HP-08 could inform approval records, but it does not cover complex organisational roles.

## Implementation phases
Needs investigation.

## Acceptance criteria
Needs investigation.

## Testing and verification
Needs investigation. A self-hosted test deployment with a demo identity provider is the likely route (the packaged Docker Compose deployment ships one, per the docs).

## Prototype and demonstration opportunities
- A first-sign-in walkthrough recorded on a test deployment, once one exists.

## Education and onboarding
- Admin quick-start: from empty deployment to a working team setup.
- Explainer: sealed versus extensible agents.

## Research notes, sources and open questions
- With most admin features documented, what specifically remains for the Q4 2026 item?
- How does the UNLICENSED status of `admin/` affect outside contributions?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [Users and access](https://www.thunderbolt.io/docs/admin/users-and-access/), [Organization resources](https://www.thunderbolt.io/docs/admin/organization-resources/), [LICENSING.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/LICENSING.md).
