# Module 01 — Workflow discovery and decomposition

## Lesson 8.1 — Map a business task before selecting technology
### Objectives
Prerequisites: Session 2 test evidence and audience definition. Allow 55 minutes. Define a task, inputs, steps, expected output, human review and failure handling.
A workflow is a repeatable sequence of actions with an outcome. Decompose the current state before designing an improvement. Example: a fictional warehouse clerk receives a count sheet, validates SKU and quantities, compares to expected stock, groups discrepancies, and sends a reviewed report. Arithmetic and schema validation may be deterministic; an AI assistant may help explain exceptions or generate a draft narrative.
Use a process map that separates input, operation, decision and output. Ask which steps need exact calculation, contextual judgment or approval. Select only capabilities proven in Session 2. If a file or tool route is unavailable, use plain synthetic text rather than simulate a capability.
![Conceptual workflow from synthetic data to reviewed result](../../assets/diagrams/workflow-review.svg)
This is a generic process, not a claim about native automation or actual savings.

## Lesson 8.2 — Establish a fair baseline and repeatable experiment
Prepare a fixed dataset: A-100 expected 12 counted 10; B-200 expected 8 counted 8; C-300 expected 4 counted 5. Create an expected result using deterministic arithmetic. The same data must be used for baseline and candidate workflow. Define start and end, time spent, errors and manual corrections.
Perform the baseline manually or with an existing approved process. Repeat both methods if practical; record variation and order effects. An AI workflow that looks faster but produces wrong results is not an improvement. Include setup time and review cost. Do not generalize from a small synthetic demonstration to all customers.
Use your Session 2 test log format. Document actual inputs, instructions, versions, outputs and exceptions. Keep all data fictional.

## Exercise 01 — Apply and explain
1. Map a fictional ERP task and identify which steps should be deterministic.
2. Choose a verified execution route or explain why a simpler one is needed.
3. Define a baseline and an acceptance test for the same synthetic input.
