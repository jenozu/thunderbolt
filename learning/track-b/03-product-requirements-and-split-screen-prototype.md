# Module 03 — Product requirements and split-screen prototype

## Lesson 11.5 — Translate workflow friction into a scoped requirement
### Objectives
75 minutes. Use the [innovation backlog](../../docs/INNOVATION_BACKLOG.md) as the authoritative proposal scope. No implementation in this assignment.
Start with an observed workflow: a main coordinator conversation is open while a separate specialist conversation is needed. Identify what switching, copying and restoring context costs. A problem statement describes the friction and its effect; a solution hypothesis describes a possible improvement. A requirement specifies an observable behavior; acceptance criteria establish how to test it.
For I01, a scoped design might support two independently selected conversations, independent drafts, visible active request state, resizable panes, a single-pane mobile fallback, keyboard focus and persistence or an explicitly deferred layout setting. I02 adds linked child threads; do not bundle context synchronization and multi-agent automation into the first prototype.
Define non-goals: no importing private chat histories, no silent cross-chat context, no automatic tool permission escalation, no upstream modification, no claims of existing functionality.
Measure baseline context switches, copy operations, completion time and perceived friction using the same fictional scenario. Do not invent measurements.

## Lesson 11.6 — Prototype the proposed split-pane experience
![Proposed split-screen conversations](../../assets/diagrams/proposed-split-pane.svg)
This is an independent concept, not a screenshot or upstream feature claim.
Sketch two conversation panes, a divider, clear labels and independent composers. Distinguish focused pane from currently streaming pane: they may differ. Define expected behavior when changing selection, shrinking a pane, restoring a session, sending, cancelling, or handling a failure. For narrow screens, switch between panes without losing drafts or history.
Write a state transition table before coding: event, previous state, next state, affected chat, expected visible result. Include keyboard-only operation and screen-reader names. A prototype can be static and use synthetic messages; it must not imply working integration.
### Acceptance test
Send synthetic messages independently in two conversations. Switch focus during streaming. Cancel A while B continues. Reload and check persistence or the documented deferral. Verify original single-pane behavior remains intact. These are future tests, not completed tests.
### Takeaway
The first prototype should reduce a specific observed friction without increasing security or state-management risk.

## Exercise 01 — Apply and explain
1. Write an I01 problem statement, requirement and three measurable acceptance criteria.
2. Sketch the two-pane layout and specify keyboard and mobile fallback behavior.
3. Construct a state transition table for send, switch, cancel and reload.
4. Explain which proposed feature should be deferred and why.
