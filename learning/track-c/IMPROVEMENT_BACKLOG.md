# Private documentation improvement backlog

| ID | Evidence | Audience / issue | Proposed improvement | Confidence |
|---|---|---|---|---|
| DI-01 | [Introduction](https://www.thunderbolt.io/docs/) says optional E2EE; [FAQ](https://www.thunderbolt.io/docs/faq/) and [Self-Hosting](https://www.thunderbolt.io/docs/self-hosting/) describe always-on E2EE. | Administrators may misstate the encryption guarantee. | Pin version and clarify default/optional policy, encrypted fields and recovery in a versioned trust-boundary diagram. | High for wording difference; unknown implementation truth. |
| DI-02 | [Self-Hosting](https://www.thunderbolt.io/docs/self-hosting/) service overview differs from [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/) which explicitly includes admin server. | Deployment planners may miss a service. | Reconcile versioned service list and network diagram. | High for observed wording; topology needs verification. |
| DI-03 | [Connections](https://www.thunderbolt.io/docs/using/connections/) describes direct, proxy and peer-to-peer routes in several sections. | New users may confuse test reachability and actual chat routing. | Add a conditional routing matrix and annotated conceptual explainer. | Medium; pedagogical suggestion, not an objective defect. |

Private only; do not submit upstream or contact maintainers.

DI-04 — [Chat](https://www.thunderbolt.io/docs/using/chat/) describes including attachments in exports; [FAQ](https://www.thunderbolt.io/docs/faq/) describes excluding them. Learners and administrators planning recovery may reach different conclusions. Clarify export format and applicable versions, validate with harmless files on a pinned release, and add an export/recovery matrix. High confidence in observed wording difference; actual behavior unknown.
