# Research and development method

## Phases and acceptance criteria
| Phase | Deliverables | Accepted when |
|---|---|---|
| R0 Discovery and requirements | Dated official source, explanation, user problems, use cases and open questions | Sources resolve; at least three use cases are recorded, or gaps are marked; owner accepts the scope |
| R1 Technical research and feasibility | Pinned source review, capability inventory, dependency and risk list | Each existing-capability claim has a source; competitor claims used in decisions are verified; feasibility is explained |
| R2 Architecture and design | Interfaces, data flow, permissions, failure cases and UI states | Every acceptance criterion maps to a design element and a test; owner accepts the design |
| R3 Proof of concept | Smallest experiment for the main uncertainty | One written question is answered with a repeatable result, including a negative result |
| R4 Prototype implementation | Isolated working prototype and setup instructions | The main workflow runs from a clean setup using synthetic data; licensing is checked |
| R5 Testing and validation | Test results, security cases, usability notes and limitations | All required criteria pass, or failures are recorded and accepted by the owner |
| R6 Documentation and education | Explainer, tested tutorial and onboarding notes | Someone who did not build it can complete the tutorial |
| R7 Portfolio demonstration | Curated case study and demonstration | Claims link to evidence; private material is removed; owner approves presentation |

## Status rules
- **Not started:** no accepted assignment.
- **In progress:** work exists but deliverables are incomplete.
- **Ready for review:** deliverables are ready and need owner acceptance.
- **Complete:** acceptance criteria are met and linked evidence exists.

A phase is never completed by time spent, a merged pull request or an agent's statement alone.

## Conversation names
Use `W12 / RM-10 / R2 — Automatic command review — Architecture`. The feature reference is stable even if Thunderbolt changes a title or quarter.

## Handoff contents
- Feature, phase and assignment.
- Source revisions and dates.
- Deliverables and evidence.
- Acceptance criteria met and not met.
- Decisions needed, risks and limitations.
- One recommended next assignment.
