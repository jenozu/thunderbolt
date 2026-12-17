# Module 02 — Integrations and evidence

## Lesson 2.3 — Test one documented connection safely
### Objectives
60 minutes including practice. Distinguish connectivity, permission, invocation and correct results.
Read [Connections](https://www.thunderbolt.io/docs/using/connections). For the built-in assistant select a tool-capable model and a trusted, read-only test connection if available. Review server ownership, endpoint, requested scopes and data retention. Do not connect employer accounts. A synthetic local test server is an option only if your configuration supports it and you can operate it safely.
Try a lookup with an independently known result. Record whether the tool appeared, whether approval was requested, whether the call succeeded and whether the final answer matches. If no safe connection is available, explicitly mark blocked and continue using plain text. Never install an untrusted MCP server merely to finish a lesson.
### Troubleshoot by layer
A successful endpoint check is not proof of usable authentication. If the tool is missing, inspect model tool support and the selected agent. If the tool returns a result but the answer is wrong, separate tool correctness from model interpretation. Reject unexpected writes or shell commands.

## Lesson 2.4 — Investigate external-agent authentication and preserve evidence
The [article idea A01](../../deliverables/02-technical-writing/article-ideas.md) asks whether existing AI subscriptions can be used with compatible external agents. This is a research question, not a claim. ACP defines client-agent communication; it cannot grant access to someone else's service.
Check the current official provider documentation for the specific agent, its supported authentication, subscription eligibility, quota and API billing. Compare provider policy with the Thunderbolt connection guide. Test only a route you are authorized to use and only when cost is clear. Record account type generically, not identity or tokens. If a route uses API billing or the policy is unclear, stop and label the question unresolved.
### Evidence log
Use [testing log](../../research/testing-log.md). For each test save ID, date, build, prerequisites, sanitized input, exact steps, expected result, actual result, pass/fail/blocked, limitations and relevant claim IDs. Keep screenshots private and crop account information. A single screenshot can establish a visible state, not prove unseen processing or billing.
### Takeaway
Record negative results and distinguish personally tested behavior from documentation. A valid test may end in a blocker.

## Exercise 01 — Apply and explain
1. Design a read-only tool test and explain the exact permission boundary.
2. Explain how you would distinguish an authentication problem from a tool result problem.
3. Record one real test or blocker in the log; what claim does it support?
4. List the evidence needed before writing A01's subscription conclusion.
