# RM-02 — Token and cost tracking

## Plain-language explanation
Every model request consumes tokens, and tokens cost money. This roadmap item would show people how many tokens they use and what that costs, and let team administrators follow usage across the organisation against their budget.

## User problems addressed
- People cannot see what their usage costs until a limit or an invoice arrives.
- Administrators cannot connect spending to teams, models or features.
- The same workspace mixes several payment paths (managed models, own keys, local models, external agents), which are easy to confuse.
- Long conversations silently grow in cost because the whole history is resent each turn.

## Practical use cases
- A user checks which chats or models consumed most of this week's allowance.
- An administrator sees spend by group and model against a monthly budget.
- A user compares the cost of a long chat before and after starting a fresh one.
- A future background agent shows the cost of each run.

## Existing Thunderbolt capabilities
- **Upstream:** managed inference checks price first, then quota, before every upstream request, and records a hold that settles to actual usage ([managed-inference.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/managed-inference.md)).
- **Upstream:** `inference_prices` stores per-token input, output and cache-read prices; `inference_usage` stores per-user provider, model, prompt, completion and total tokens and cost in nano-USD ([inference-usage-schema.ts](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/backend/src/db/inference-usage-schema.ts)).
- **Available:** managed usage is metered against rolling 5-hour and 7-day allowances; models reached with a user's own key are never metered by Thunderbolt ([Customize](https://www.thunderbolt.io/docs/customize/)).
- **Available:** admins set model prices in USD per million tokens; a model without a price is refused ([Organization resources](https://www.thunderbolt.io/docs/admin/organization-resources/)).
- **Available:** a composer ring on desktop shows how much of the context window a conversation uses ([Chat](https://www.thunderbolt.io/docs/using/chat/)).
- **Planned:** user-visible tokens and cost, and org-level usage against budget (official roadmap, Q1 2027).

## Relevant competing implementations
Unverified in this checkpoint.
- Model provider consoles show usage and cost by key, model and day.
- Some chat products show remaining allowance rather than cost.
- AI gateways attribute spend to users, teams and tags with budgets and alerts.

## Technical feasibility
Feasible for managed models immediately, because the server ledger already holds the data; the gap is presentation and aggregation. Own-key usage can be measured on the device from provider responses (token counts), but cost requires a local price table and is an estimate. Local models have tokens but no cost. External ACP agents generally do not report token usage to the client, so their usage may be unavailable rather than zero. The honest design distinguishes measured, estimated and unavailable.

## Proposed architecture
Proposed, not Thunderbolt's architecture. A usage event per model request: source (managed, own key, local, external agent), model, prompt, completion and cache tokens, cost with a `basis` field (billed, estimated from price table, unavailable), chat ID, run ID and feature tag (chat, review, background). Managed events come from the existing ledger; own-key and local events are recorded on the device and stay local unless the user syncs them (they reveal usage patterns). Org views aggregate only server-side managed usage unless the org explicitly collects more. Budgets reuse the existing allowance windows.

## Dependencies and prerequisites
- Token counts from each provider path (to verify per provider).
- A maintained price table for own-key estimates, clearly labelled as estimates.
- Run and feature identifiers from background agents (RM-08) and command review (RM-10).
- Admin surfaces (RM-01) for org views.

## Security, privacy and permissions
- Usage metadata reveals behaviour; device-recorded usage should stay local by default.
- Org dashboards must not expose message content; counts and costs only.
- Per-user org visibility should follow role permissions and be disclosed to members.

## User experience considerations
- Always label cost as billed, estimated or unavailable; never show zero for unknown.
- Show cost where decisions happen: per chat, per run, and near the model picker.
- Explain why long chats cost more and offer "continue in a fresh chat".

## Master Harness connections

- HP-06 supports reporting only what can be measured, without inventing billing data.
- HP-01 helps show which steps need a model at all.

## Implementation phases
1. Personal view of managed usage from the existing ledger, by day and model.
2. Device-side usage events for own-key and local models, with estimates labelled.
3. Per-chat and per-run cost display.
4. Org aggregation and budget alerts for managed usage.
5. Attribution tags for background runs and review calls.

## Acceptance criteria
- Personal managed usage matches ledger totals exactly for a test account.
- Every displayed cost shows its basis; unavailable never renders as zero.
- Own-key estimates use a dated price table and state the date.
- Org views contain no message content.

## Testing and verification
Reconciliation tests between ledger and UI totals; provider-response fixtures for token extraction; price-table tests with cache-read pricing; privacy tests confirming device-local usage does not sync by default; role tests for org visibility.

## Prototype and demonstration opportunities
- R3 sketch: a usage view mock showing billed, estimated and unavailable side by side, using synthetic events.
- Demonstration: the cost growth of a long conversation versus a fresh one, using published prices and synthetic token counts, labelled as illustrative.

## Education and onboarding
- Explainer: tokens, context windows and why long chats cost more.
- Guide: reading your usage and allowances.
- Admin guide: pricing models and setting budgets.
- Community prompt: which cost views people actually need.

## Research notes, sources and open questions
- Is personal usage meant for managed models only, or all paths?
- Do ACP agents expose usage through any protocol field?
- Should device-recorded usage sync, given it reveals behaviour?
- Sources: [official roadmap](https://www.thunderbolt.io/roadmap/), [managed-inference.md](https://github.com/thunderbird/thunderbolt/blob/109590d1e66521391ab2a577c8948a5a46285920/docs/internals/architecture/managed-inference.md), [Customize](https://www.thunderbolt.io/docs/customize/), [Organization resources](https://www.thunderbolt.io/docs/admin/organization-resources/).
