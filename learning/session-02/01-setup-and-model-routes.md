# Module 01 — Setup and model routes

## Lesson 2.1 — Prepare a reproducible test environment
### Objectives and prerequisites
Finish Session 1. Allow 60 minutes for this module, including setup. Record version, route, configuration and reproducible results.
A test is an experiment with a known input, expected result and recorded actual result. Installation success is not evidence that inference or tools work. A release build may differ from the documentation.
Open the [official download page](https://www.thunderbolt.io/) and follow the current instructions for your operating system. Check the [release notes](https://github.com/thunderbird/thunderbolt/releases) and supported deployment requirements. The documentation describes a backend for sign-in; do not assume a desktop install alone works offline. If the official web experience is available to you, it can be a smaller starting point. Do not bypass access requirements.
Record OS, client version, server or deployment type, date, and whether the client can start and sign in. Keep a separate test profile if feasible. Use only synthetic files, no work credentials, customer records or private conversations. Stop at an unexpected payment or permission prompt.
### Failure isolation
If startup fails, distinguish installer, authentication, backend connectivity and application-version errors. Capture exact error text without secrets; reproduce once; change one variable. A blocked test is a useful result, not an excuse to claim success.

## Lesson 2.2 — Connect a supported model and establish a baseline
A provider route determines who executes inference and how it is authenticated. Thunderbolt's [introduction](https://www.thunderbolt.io/docs/) documents direct and compatible endpoints, local model servers and external agents. Availability depends on deployment and hardware. Consult current model settings documentation before choosing.
Choose an existing authorized or local route; do not add a paid API key. A local model needs adequate memory and may be slower or less capable; a remote route may transmit prompts and impose charges. Verify cost before sending.
### Synthetic baseline
Use three rows: SKU A-100, expected 12, counted 10; B-200, expected 8, counted 8; C-300, expected 4, counted 5. Ask for differences using counted minus expected. Expected: -2, 0, +1. Check each arithmetic result yourself. Try one repetition with the same input and record any differences. Do not let the assistant's confidence replace comparison.
Record route, displayed model name, actual output, latency if measured, and any visible error. Never record API keys, tokens or real account IDs. Compare a deterministic calculation for correctness.
### Takeaway
An answered chat establishes one bounded test on one setup. It does not establish compatibility with other models or billing plans.

## Exercise 01 — Apply and explain
1. Describe your setup and expected result without including any credential.
2. Which observation would establish a working inference route, and which would establish only sign-in?
3. Compare actual output with expected differences. What failed or remains unknown?
