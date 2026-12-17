# Module 02 — Product ecosystem
## Lesson 1.4 — Follow the request through the stack
### Objectives and prerequisites
20 minutes including practice. Complete Product identity first. Distinguish a workspace, an agent harness, a model endpoint and a tool.
### The four roles
A workspace is the environment where you organize chats and give instructions. A large language model (LLM) predicts tokens, small units of text or other encoded input, to generate a response. Inference is the computation that produces those tokens using an already-trained model. The harness prepares the request, manages the conversation and may coordinate tool calls. An integration exposes a particular operation or data source. One program can perform multiple roles.
A provider operates a model endpoint; a gateway may offer a common API across providers. An API is an agreed interface between programs, not a user subscription. A context window limits how much encoded information the model can consider at once; visible history and actual model context are not necessarily identical.
### Synthetic shipping example
You ask for a summary of three fictional shipments. The workspace collects your message; the harness includes relevant instructions and data; the model generates a proposed summary. If a tool is exposed, the model may request a lookup and the harness executes the authorized operation, then returns its result for further inference. The model does not directly query your ERP by virtue of being intelligent.
![Conceptual workspace, harness, optional gateway and model layers](../../assets/diagrams/layers.svg)
These roles overlap and the illustration is not an upstream component map.
### Thunderbolt connection
The official introduction and Connections guide document a built-in assistant and a route to compatible external agents. The latter may select its own model and tools rather than the workspace model selector. This is documented, not personally tested. Compare the two routes before recommending one.
### Common misconception
A single interface does not imply a single execution environment or one billing account. A model gateway is not automatically an agent harness.
### Key takeaway
Trace responsibility rather than counting product logos. See [official introduction](https://www.thunderbolt.io/docs/) and [Connections](https://www.thunderbolt.io/docs/using/connections).
## Exercise 01 — Trace a task
1. Draw the four roles for a fictional inventory exception report and identify which role checks stock.
2. Explain how the same visible workspace might use a different inference route.
3. Which information would you need before claiming a model is free to use?
## Optional discussion notes
Explain tokens, context limits and request routing using a fictional five-row CSV. Explore how an optional gateway changes cost and data flow without adding capabilities to the underlying model.
