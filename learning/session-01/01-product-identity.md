# Module 01 — Product identity
## Lesson 1.1 — What is Thunderbolt?

Suppose you want to ask, “Turn this fictional packing list into one sentence: two shirts, a charger and a notebook.” What supplies the place to type, what produces the sentence, and where might the words go? By the end of this lesson, you should be able to identify those roles, trace this harmless question and distinguish a documented capability from something you have actually tried.

### The roles before the route

[Thunderbolt's introduction](https://www.thunderbolt.io/docs/) describes an open-source AI **workspace** with a built-in assistant and a way to use compatible external agents. The **client** is the app you use on a device: it presents the chat, accepts your message and displays the reply. The **model** is the system that generates an answer from supplied input; generating an answer is called **inference**. A **provider** makes a model available, either as a service you connect to or, for a local model, through software running on your hardware. Thunderbolt itself is the workspace, not the model. [Using Thunderbolt](https://www.thunderbolt.io/docs/using/) distinguishes the built-in assistant's model choice from an external agent's own model.

An **agent** is software that handles the request and may decide to use a **tool**, an operation such as searching a source. The built-in assistant is Thunderbolt's agent; an optional external agent is a separate program that can answer a chat instead. A tool cannot read your inventory merely because a model mentions it: a connection and permission to the underlying data would have to exist. [Connections](https://www.thunderbolt.io/docs/using/connections/) describes these separate routes. No tool is needed for our packing list.

A **backend** is the server side of a deployment, separate from the client on your device. The [introduction](https://www.thunderbolt.io/docs/) says it is currently required for sign-in and web search. It does **not** follow that every model request takes the same path through it: the [FAQ's network section](https://www.thunderbolt.io/docs/faq/) distinguishes direct desktop/mobile requests, a selected cloud proxy and the web client's backend route. That is why a picture of one universal wire would mislead you.

Think of the workspace as a desk that holds your question and response, and the model as an answer-producing service. The analogy helps you separate organization from generation. It stops working if you imagine paper staying on the desk: a request may cross a network boundary, and the chosen agent, tool or model route determines which other systems receive it.

### Trace the fictional packing list

1. **You** enter the invented list in a Thunderbolt **client**. The client handles the chat interface and its local data; the [FAQ](https://www.thunderbolt.io/docs/faq/) describes a local database on each device.
2. In this worked case you choose the **built-in assistant** and a configured model. The assistant prepares a request for that model. The provider or local model performs inference and returns a proposed sentence. The client displays the result. The model generates the answer; a correct count still needs your check.
3. **The boundary matters:** with your own cloud provider key, the prompt goes to that provider and inference may be billed there; with a local model, inference runs on your hardware. A deployment-managed model uses the deployment's provider account. These are documented alternatives in the [FAQ's cost and data sections](https://www.thunderbolt.io/docs/faq/), not a promise that every fresh installation has a free, working model. Free software and free inference are different claims.
4. If you select an **external agent** instead, Thunderbolt remains the chat interface, but the separate agent answers using its **own** model and tools. Thunderbolt's built-in model picker does not determine that agent's model, according to [Using Thunderbolt](https://www.thunderbolt.io/docs/using/) and [Connections](https://www.thunderbolt.io/docs/using/connections/). Check that agent's access rules and billing separately; a protocol connection alone says nothing about subscription entitlement.

For this example, a reasonable *predicted* summary is “Pack two shirts, a charger and a notebook.” That sentence is a hand-written illustration, **not output observed from Thunderbolt**. If you received a reply that omitted the charger, the first check would be against the original fictional list, not whether the chat interface looked successful. A real chat attempt also depends on an accessible deployment and a configured, authorized inference route; neither is assumed here. The later [request-path lesson](02-product-ecosystem.md) traces the harness and optional tool call in more detail.

### Check your understanding

A colleague says: “I switched the model selected for Thunderbolt's built-in assistant, so my external agent must now use that model; also, my chat history is on my device, so my packing list cannot reach a provider.” Identify **two** unsupported conclusions and the evidence you would inspect before choosing a route.

**Answer and why:** The external agent chooses its own model; the built-in assistant's picker does not control it ([Using Thunderbolt](https://www.thunderbolt.io/docs/using/)). Local chat storage does not determine where an inference request travels; inspect the selected agent, model/provider and client/proxy route ([FAQ](https://www.thunderbolt.io/docs/faq/)). If you answered “all data stays local because the database is local,” revisit step 3; storage and inference are different operations. If you answered “the model picker changes every agent,” revisit step 4. Do not infer a successful request or a price from either setting alone.

**Independent teach-back:** Without copying the definitions above, explain Thunderbolt to someone who has only used a hosted chat app. Use a different harmless question. Name the client, assistant or external agent, model/provider and backend; explain one condition under which data or cost changes. Mark which parts are documented and which you have personally observed. A paper trace demonstrates understanding of roles; it does not count as a successful product test.

**Evidence boundary (reviewed 2026-12-28):** The product descriptions above are **official documentation, untested here**. The roles and packing-list trace are a **conceptual illustration**. At upstream source revision [`b9a79734d6f65696e2b0c4f9a63177f2586ee681`](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/src/acp/connect.ts#L78), `connectToAgent` selects built-in, managed HTTP and ACP adapter branches; this is a **source observation**, not verification of an installed release or of a specific request path. The [introduction](https://www.thunderbolt.io/docs/) describes encryption as optional, while the [FAQ](https://www.thunderbolt.io/docs/faq/) describes it as always on; the release-specific discrepancy remains unresolved (audit V01 and related privacy checks). Do not use this lesson to assert an encryption default or to enter private information while investigating. No roadmap feature or firsthand runtime behavior is asserted.

## Lesson 1.2 — Three pillars
- Choose your AI: model flexibility and less dependency on one provider.
- Bring your tools: compatible agents, skills and integrations can extend tasks.
- Keep your independence: open source, local-first storage and self-hosting options can provide more control.

## Lesson 1.3 — Features versus benefits
| Feature | Potential customer benefit |
|---|---|
| Open source | Transparency and customization |
| Multiple providers | Model choice |
| Local models | Local inference when configured appropriately |
| MCP | Connect compatible tools and data |
| Self-hosting | Infrastructure control |
| Encrypted synchronization | Protection of supported synchronized content |

Local-first storage does not guarantee that cloud model requests stay local. Verify each feature and its conditions in the claim register.

## Exercise 01 — First impressions
Spend ten minutes exploring the homepage independently. Answer in your own words:
1. What do you believe Thunderbolt is?
2. What problem is it trying to solve?
3. What makes it different from ChatGPT or Claude?
4. Who would benefit most?
5. What interests you personally?
6. What confused you or could be explained better?

Submit answers for review before Module 02. Save original observations in research/product-notes.md. No completion claimed.

## Optional discussion notes
A model provides intelligence; a gateway such as OpenRouter provides unified model access; an agent harness orchestrates tasks; a workspace such as Thunderbolt provides an interface and may include a harness. These layers overlap. ACP connects a client to an external agent; MCP connects compatible AI applications to tools and data. ACP itself does not grant subscription access. Direct API billing is generally separate from consumer subscriptions; external agent authentication may use existing allowances, subject to compatibility and provider terms. See ../../deliverables/02-technical-writing/article-ideas.md for the deferred investigation. No subscription tests have been performed.
