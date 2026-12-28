# Module 01 — Product identity
## Lesson 1.1 — What is Thunderbolt?

Suppose you want to ask, “Turn this fictional packing list into one sentence: two shirts, a charger and a notebook.” What supplies the place to type, what produces the sentence, and where might the words go? By the end of this lesson, you should be able to identify those roles, trace this harmless question and distinguish a documented capability from something you have actually tried.

### Start with the question and the app

[Thunderbolt's introduction](https://www.thunderbolt.io/docs/) calls it an open-source AI **workspace** with a built-in assistant. You, the person, type into the **client**: the Thunderbolt app on your device. It keeps a local chat record and displays replies. The **model** is the system that generates the words in an answer; that process is **inference**. The workspace and model have different jobs. [The FAQ](https://www.thunderbolt.io/docs/faq/) describes the local database.

Picture the workspace as a desk for your question, and the model as an answer-producing service. That analogy stops working if you assume the question stays on the desk: depending on the model route, its contents may be sent to another system.

### Who supplies the answer?

For our fictional packing list, first choose Thunderbolt's **built-in assistant**. It handles your request and uses a configured model. A **provider** hosts or serves a model; the *model* generates the text, whether hosted by a cloud provider or run locally on your hardware. [Using Thunderbolt](https://www.thunderbolt.io/docs/using/) describes the built-in model picker.

A different choice is an **external agent**, a separate program that answers in the same chat window but brings its own model and optional tools. A **tool** is an operation, such as looking something up; the packing list needs none. A tool cannot read private data without a configured connection and access. Thunderbolt's built-in model setting does not change an external agent's model ([Connections](https://www.thunderbolt.io/docs/using/connections/)).

Finally, a **backend** is the server side of a Thunderbolt deployment. The [introduction](https://www.thunderbolt.io/docs/) says it is currently needed for sign-in and web search. Model requests need not all pass through it: the [FAQ](https://www.thunderbolt.io/docs/faq/) describes direct desktop/mobile requests by default, an optional cloud proxy, and the web client's usual backend route with a documented loopback exception.

### Trace the fictional packing list

1. **You** enter the invented list in a Thunderbolt **client**. The client handles the chat interface and its local data; the [FAQ](https://www.thunderbolt.io/docs/faq/) describes a local database on each device.
2. In this worked case you choose the **built-in assistant** and a configured model. The assistant prepares a request for that model. The selected model performs inference and returns a proposed sentence; a provider, if used, serves that model. The client displays the result. The model generates the answer; a correct count still needs your check.
3. **The boundary matters:** with your own cloud provider key, the prompt goes to that provider and inference may be billed there; with a local model, inference runs on your hardware. A deployment-managed model uses the deployment's provider account. These are documented alternatives in the [FAQ's cost and data sections](https://www.thunderbolt.io/docs/faq/), not a promise that every fresh installation has a free, working model. Free software and free inference are different claims.
4. If you select an **external agent** instead, Thunderbolt remains the chat interface, but the separate agent answers using its **own** model and tools. Thunderbolt's built-in model picker does not determine that agent's model, according to [Using Thunderbolt](https://www.thunderbolt.io/docs/using/) and [Connections](https://www.thunderbolt.io/docs/using/connections/). Check that agent's access rules and billing separately; a protocol connection alone says nothing about subscription entitlement.

The accompanying figure is a **conceptual choice map**, not a single sequence that every installation follows. The person enters the prompt into a client. For this worked route, the built-in assistant uses the selected model; an external agent is an alternative, not a simultaneous second recipient. Tools are optional. The backend's role in sign-in and sync is separate from whether a model request is direct or proxied. The destination and possible cost depend on the route.

For this example, a reasonable *predicted* summary is “Pack two shirts, a charger and a notebook.” That sentence is a hand-written illustration, **not output observed from Thunderbolt**. If you received a reply that omitted the charger, the first check would be against the original fictional list, not whether the chat interface looked successful. A real chat attempt also depends on an accessible deployment and a configured, authorized inference route; neither is assumed here. The later [request-path lesson](02-product-ecosystem.md) traces the harness and optional tool call in more detail.

### Check your understanding

A colleague says: “I switched the model selected for Thunderbolt's built-in assistant, so my external agent must now use that model; also, my chat history is on my device, so my packing list cannot reach a provider.” Identify **two** unsupported conclusions and the evidence you would inspect before choosing a route.

<details><summary>Compare your route reasoning</summary>

**Answer and why:** The external agent chooses its own model; the built-in assistant's picker does not control it ([Using Thunderbolt](https://www.thunderbolt.io/docs/using/)). Local chat storage does not determine where an inference request travels; inspect the selected agent, model/provider and client/proxy route ([FAQ](https://www.thunderbolt.io/docs/faq/)). If you answered “all data stays local because the database is local,” revisit step 3; storage and inference are different operations. If you answered “the model picker changes every agent,” revisit step 4. Do not infer a successful request or a price from either setting alone.

</details>

**Classify the evidence:** (A) The official FAQ says a cloud model with your key sends prompts to its provider. (B) A screenshot of a reply in one named build shows the charger in the summary. (C) A roadmap proposes a future feature. Which is documented, observed, or planned? Does B prove all clients and routes behave that way?

<details><summary>Check the evidence classification</summary>

A is **documented**, not tested by reading it. B is an **observation of that named run**, if its origin is trustworthy; it cannot prove every client or route behaves the same way, nor that the answer is correct without checking the original list. C is **planned**, not current functionality. Calling A firsthand tested confuses reading with execution; calling C available confuses intention with delivery.

</details>

**Independent teach-back:** Without copying the definitions above, explain Thunderbolt to someone who has only used a hosted chat app. Use a different harmless question. Name the client, assistant or external agent, model/provider and backend; explain one condition under which data or cost changes. Mark which parts are documented and which you have personally observed. A paper trace demonstrates understanding of roles; it does not count as a successful product test.

**Evidence boundary (reviewed 2026-12-28):** The product descriptions above are **official documentation, untested here**. The roles and packing-list trace are a **conceptual illustration**. At upstream source revision [`b9a79734d6f65696e2b0c4f9a63177f2586ee681`](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/src/acp/connect.ts#L78), `connectToAgent` selects built-in, managed HTTP and ACP adapter branches; this is a **source observation**, not verification of an installed release or of a specific request path. The [introduction](https://www.thunderbolt.io/docs/) and [FAQ](https://www.thunderbolt.io/docs/faq/) disagree on the encryption default (audit V01); this lesson makes no default claim. No roadmap feature or firsthand runtime behavior is asserted. Exercise 01 below is a shared module-wide first-impressions task; the classification question above assesses this lesson's evidence outcome.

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
