# Module 04 — Privacy and independence
## Lesson 1.7 — Where information travels
### Objectives
20 minutes with practice. Trace storage, inference, sync and tool boundaries; distinguish local-first and local-only.
Local-first describes a preference for working with data on a device before optional synchronization. Local inference means the computation runs on a local model server. Self-hosting means operating infrastructure under your control, but external calls may still leave it. Data sovereignty concerns which legal and operational jurisdictions govern data, not simply where a device sits.
Thunderbolt's privacy page says chats are stored locally first and describes encryption for synced sensitive fields. Its documentation also describes optional end-to-end encryption and deployment controls. Verify actual settings; do not turn these statements into an unconditional privacy guarantee. Metadata can have different protections. Attachments may be sent to inference providers. External agents, search and tools receive the information needed for their work.
### Follow a fictional request
A synthetic packing list is attached to a chat. The client stores a conversation locally. Sending it to a remote model creates a separate disclosure. If synchronization is enabled, conversation fields may be transferred to the sync service under its configured encryption. If a remote tool is used, its arguments cross another boundary. Deleting the local chat need not erase copies retained by other services.
![Data paths and separate privacy boundaries](../../assets/diagrams/privacy-boundaries.svg)
The diagram is conceptual. Dashed routes are conditional; exact transport and retention depend on configuration.
### Practical controls
Use invented data, least-privilege credentials, narrow tool approval, documented retention terms and a clear rollback plan. Check where models actually run; inspect synchronization and telemetry settings and avoid exporting secrets. Do not equate encryption in transit with end-to-end encryption or provider-side confidentiality.
### Independence and cost
Open source permits inspection and modification under its license. It does not remove infrastructure costs or grant model subscriptions. A direct API, a local model and an external agent each have distinct performance, hardware and billing constraints.
### Sources
[Privacy](https://www.thunderbolt.io/privacy/), [Introduction](https://www.thunderbolt.io/docs/), [Connections](https://www.thunderbolt.io/docs/using/connections).
## Exercise 01 — Privacy review
1. Identify four places a fictional invoice might travel and one control for each.
2. Explain why local-first storage does not make a cloud prompt private from the cloud provider.
3. Compare local inference and self-hosting; give one scenario where they differ.
4. Which settings and provider terms would you verify before recommending a deployment?
## Optional discussion notes
Compare threat models: accidental disclosure, compromised remote integration, local device theft and loss of recovery material. Avoid testing with confidential data.
