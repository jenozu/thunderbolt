# Private documentation improvement backlog

| ID | Evidence | Audience / issue | Proposed improvement | Confidence |
|---|---|---|---|---|
| DI-01 | [Introduction](https://www.thunderbolt.io/docs/) says optional E2EE; [FAQ](https://www.thunderbolt.io/docs/faq/) and [Self-Hosting](https://www.thunderbolt.io/docs/self-hosting/) describe always-on E2EE. | Administrators may misstate the encryption guarantee. | Pin version and clarify default/optional policy, encrypted fields and recovery in a versioned trust-boundary diagram. | High for wording difference; unknown implementation truth. |
| DI-02 | Current [Self-Hosting](https://www.thunderbolt.io/docs/self-hosting/) and [Requirements](https://www.thunderbolt.io/docs/self-hosting/requirements/) both list the admin server; [FAQ](https://www.thunderbolt.io/docs/faq/) has a shorter component list. | Earlier discrepancy resolved in the detailed pages; FAQ overview may benefit from an explicit admin mention. | Use the detailed service list and labelled private admin boundary. | Resolved in detailed pages; residual summary difference. |
| DI-03 | [Connections](https://www.thunderbolt.io/docs/using/connections/) describes direct, proxy and peer-to-peer routes in several sections. | New users may confuse test reachability and actual chat routing. | Add a conditional routing matrix and annotated conceptual explainer. | Medium; pedagogical suggestion, not an objective defect. |

Private only; do not submit upstream or contact maintainers.

DI-04 — Resolved on re-review: [Chat](https://www.thunderbolt.io/docs/using/chat/) and [FAQ](https://www.thunderbolt.io/docs/faq/) now both describe attachment-inclusive exports. The [pinned export-format reference](https://github.com/thunderbird/thunderbolt/blob/035790623aa7d2d6b7e9a6982eb2a312c60d8c43/docs/internals/architecture/export-format.md) explains v2 ZIP, opt-out, and v1 legacy JSON. Remaining educational opportunity: distinguish device-local attachments from sync and warn about plaintext credentials in full backups. No product test claimed.
