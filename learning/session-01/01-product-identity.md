# Module 01 — Product identity
## Lesson 1.1 — What is Thunderbolt?
Thunderbolt is an open-source AI workspace, not itself a large language model. It aims to let users work with compatible models, agents and tools. Think of a general-purpose workspace rather than only a coding IDE or a model gateway. Start with https://www.thunderbolt.io/ and follow its current documentation links. Treat feature availability as documented, tested, planned or unknown; verify before publishing.

```mermaid
flowchart TD
 U[User] --> T[Thunderbolt workspace]
 T --> M[Compatible models]
 T --> A[External agents]
 T --> X[Connected tools]
```
Simplified conceptual diagram, not official architecture.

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
