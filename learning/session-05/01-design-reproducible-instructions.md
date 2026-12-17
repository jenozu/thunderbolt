# Module 01 — Design reproducible instructions

## Lesson 5.1 — Start from an observable outcome
### Objectives and prerequisites
Use your Session 2 testing log. Allow 50 minutes. Write instructions that another person can reproduce without guessing.
A tutorial teaches a task; a reference lists facts; an explainer builds a mental model. A getting-started guide should deliver one small successful outcome. Define target reader, operating system, client version, deployment type, required permissions, inference route, cost conditions and starting state.
Use imperative steps, one action per step, expected result after meaningful milestones, and exact labels from your tested version. Avoid invented button names. For example, "Open the model settings in the tested build; select the verified local endpoint" is only publishable after you confirm those labels.
A guide for a setup you cannot reproduce should be clearly marked documented but untested. Prefer a smaller tested workflow. No secrets or personal data in screenshots, commands, URL query strings or examples.

## Lesson 5.2 — Troubleshoot with a decision path
Write failure guidance that separates symptoms from causes. If sign-in fails, record deployment and authentication state. If the model does not respond, check selected route, endpoint reachability and authorization without exposing secrets. If a tool is absent, check compatible model and agent. If the answer is incorrect, compare against a known expected result.
For each issue include symptom, diagnostic observation, safe corrective action and when to stop. Do not instruct a reader to disable security or accept unknown costs to get past an error.
Screenshots should show a relevant state, not decorate every step. Include captions, alt text, version and redaction. Test with a clean or equivalent starting state when feasible. Document any differences.
### Takeaway
Reproducibility is a stronger quality measure than the number of screenshots.

## Exercise 01 — Apply and explain
1. Specify target reader, prerequisites and one observable outcome.
2. Write three sequential steps with expected results using a tested or explicitly untested route.
3. Build a troubleshooting entry for a failed model connection.
