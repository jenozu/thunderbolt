# Module 1 — Start Here

## Lesson 1.1 — What Thunderbolt is, and what it is not

When you chat with a hosted assistant, one company supplies everything: the app, the model that writes the answer, the software that decides what to do with it, and the database that keeps your history. You cannot change one without leaving the others behind.

Thunderbolt's design answer is to make those separate, replaceable parts. It is an open-source **workspace**: the app you type into. It does not contain a language model. You connect one to it.

### Four words you need first

- **Model.** A program that takes a list of messages and produces the next one. A model API keeps no memory between calls: whatever it should know has to be sent each time.
- **Agent.** A program that uses a model in a loop. It asks the model what to do, carries out any requested action, feeds the result back, and repeats until there is an answer.
- **Tool.** An action an agent can offer to a model, such as "search the web" or "look up this SKU". The model only asks. Some other code performs the action.
- **Backend.** A server you (or your organization) run. For Thunderbolt it handles sign-in, synchronization between devices, web search, and relaying some requests.

A car analogy is close enough to start with: the workspace is the dashboard, the model is the engine, and the agent is the driver who decides when to press the pedal. It breaks down in one way that matters: here you can swap the driver per conversation.

![The Thunderbolt app holds the built-in agent, which calls a model you choose and MCP tool servers. A separate external agent, reached over ACP, brings its own model and tools. A backend provides sign-in, sync, search and relaying.](../../assets/diagrams/t1-parts.svg)
*Conceptual map of who does what, drawn from the upstream Introduction and Customize pages.*

### Two kinds of agent

Every conversation is answered by one agent, and for now you can think of two kinds.

The **built-in agent** runs inside the Thunderbolt app. You pick the model, and you decide which tool servers it may use.

An **external agent** is a separate program such as Claude Code, Codex or a server you wrote. Thunderbolt talks to it using the **Agent Client Protocol (ACP)**, an agreed message format for "here is the user's prompt" and "here is my progress, may I run this command?". The external agent runs its own model and its own tools.

That second point has a consequence people miss. The [Customize page](https://www.thunderbolt.io/docs/customize/) states that model settings apply to the built-in agent only, and that an external agent "ignores what you configure here".

| If you change | Built-in agent | External agent |
| --- | --- | --- |
| The model in Thunderbolt's settings | Answers come from the new model | Nothing happens |
| An MCP server you added under Connections | Its tools become available | The agent relies on its own tool setup |
| The Thunderbolt app you use (web or desktop) | Same job, different network route | Same agent, reached from a different client |

**MCP** (Model Context Protocol) is the other acronym you will meet constantly. The short version: ACP connects the app to an **agent**; MCP connects an agent to **tools**. Module 2 covers both properly.

### The same question, two routes

You ask: "How many units of SKU 4411 are left?" The inventory data here is invented.

- **Built-in agent with an inventory MCP server.** Thunderbolt sends your question and the tool's description to your model. The model replies with a request to call the tool. Thunderbolt's agent calls the MCP server and returns the number to the model, which writes the sentence you read.
- **External agent.** Thunderbolt sends your question over ACP and displays what comes back. Whether the agent can see any inventory system depends on how that agent was set up.

One difference has safety consequences. According to the [Connections page](https://www.thunderbolt.io/docs/using/connections/), MCP tool calls in the built-in agent are **not** approved one by one: once a server is enabled, its tools run whenever the model calls them. An ACP agent asks before editing a file or running a command, until you choose an always-allow option.

### Who it is built for

The [Introduction](https://www.thunderbolt.io/docs/) says it directly: Thunderbolt is built for organizations deploying on their own infrastructure. Individuals can self-host, but a backend is currently required for sign-in and web search. "Free and open source" (Mozilla Public License 2.0) covers the software. Models and servers still cost money.

The [official roadmap](https://www.thunderbolt.io/roadmap/) lists "Thunderbolt Cloud", a paid hosted service, as planned. It is not something you can use today. The same page lists "Create your own agents" and "Choose where your agent works", which both build on the agent boundary in this lesson.

:::details Where this boundary lives in the source code
The app treats every agent as the same shape, called an `AgentAdapter`: something with a `fetch` method that takes the chat so far and returns a stream of reply pieces. [connectToAgent](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/src/acp/connect.ts#L78) chooses the implementation by agent type:

```ts Source excerpt, simplified: src/acp/connect.ts
switch (agent.type) {
  case 'built-in':      // runs inside the app
    return createBuiltInAdapter(agent, deps)
  case 'managed-http':  // the backend's hosted agent
    return createManagedHttpAdapter(agent)
  case 'remote-acp':    // an agent you added
  case 'managed-acp':   // an ACP agent your backend serves
    return connectAcpAdapter(agent, /* ... */)
}
```

The chat screen does not need to know which one it got. That is the architectural decision behind "you can point any chat at an external agent". Notice the third implementation: a hosted agent on the backend that does not speak ACP. The two-kind summary above is a simplification.
:::

### Check your understanding

A colleague says: "I switched Thunderbolt to a cheaper model, but my Claude Code conversations still cost the same. Is the setting broken?" Answer before opening the explanation.

:::details Compare your reasoning
Nothing is broken. Claude Code is an external agent reached over ACP. Its model is chosen and paid for on its side. Thunderbolt's model setting only affects the built-in agent.
:::

:::details What this lesson rests on
- **Documented:** [Introduction](https://www.thunderbolt.io/docs/), [Customize](https://www.thunderbolt.io/docs/customize/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Roadmap](https://www.thunderbolt.io/roadmap/).
- **Source observation:** upstream commit `b9a7973` (18 December 2026). A released app may differ.
- **Conceptual:** the diagram, the car analogy and the SKU example.
- **Not personally tested:** no behavior here was run in a live Thunderbolt instance.
:::

## Lesson 1.2 — Follow one message from Send to reply {lesson-1.4}

This is the most useful thing to understand before changing Thunderbolt's code, because chat features attach somewhere along this path.

### Before you start: two ideas

**A model has no memory.** When you send your third message, the earlier messages are sent again. The conversation is kept by the application, not by the model.

**Replies arrive in pieces.** Instead of waiting for a whole answer, the client reads a long-lived HTTP response as it grows. This is streaming. A common format is Server-Sent Events: lines that start with `data:`.

### The path

![Sequence: the app saves your message locally, hands it to the agent adapter, the built-in agent calls the model, the model requests a tool, the agent runs it and calls the model again, and reply pieces stream back to the screen.](../../assets/diagrams/t1-lifecycle.svg)
*Sequence for the built-in agent with one tool call. The web app would route the model request through the backend relay.*

1. **The agent is checked.** The app re-reads the selected agent and refuses one that has since been disabled or deleted.
2. **Your message is saved first.** It is written to the local database before the reply is requested, so a failed reply does not lose what you typed. See [chat-instance.ts](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/src/chats/chat-instance.ts#L459).
3. **A request is drawn from the turn's budget.** A turn gets at most 6 requests from the chat layer within 120 seconds, so automatic retries cannot multiply without limit. See [retry-budget.ts](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/src/ai/retry-budget.ts#L5).
4. **The adapter is called.** For the built-in agent this usually starts an agent loop, built on a library called Pi, running in the app itself.
5. **The model answers or asks for a tool.** If it asks, the loop runs the tool and calls the model again. One message from you can mean several model requests.
6. **Pieces stream to the screen.** The partial reply is saved about every 500 ms, then saved once more when finished.

### What goes over the wire

Suppose you use a local model through Ollama. This is the general shape of an OpenAI-compatible request. It is an illustration, not captured Thunderbolt traffic: a real request carries a much longer system prompt and more fields.

```json Conceptual request: POST http://localhost:11434/v1/chat/completions
{
  "model": "example-local-model",
  "stream": true,
  "messages": [
    { "role": "system", "content": "You are a helpful assistant..." },
    { "role": "user", "content": "How many units of SKU 4411 are left?" }
  ],
  "tools": [
    {
      "type": "function",
      "function": {
        "name": "inventory_get_stock",
        "description": "Current stock for one SKU",
        "parameters": {
          "type": "object",
          "properties": { "sku": { "type": "string" } },
          "required": ["sku"]
        }
      }
    }
  ]
}
```

The model cannot run `inventory_get_stock`. It can only reply, in effect, "please call it with `sku` set to 4411".

Inside the app, the agent loop's events are translated into one stream format that the chat screen understands. The `type` values below are real ones from [pi-to-aisdk-stream.ts](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/shared/agent-core/pi-to-aisdk-stream.ts#L103). The IDs and values are invented, and some bookkeeping chunks are left out.

```text Conceptual stream using real chunk types
data: {"type":"start"}
data: {"type":"tool-input-available","toolCallId":"c1","toolName":"inventory_get_stock","input":{"sku":"4411"}}
data: {"type":"tool-output-available","toolCallId":"c1","output":{"units":12}}
data: {"type":"text-start","id":"t1"}
data: {"type":"text-delta","id":"t1","delta":"There are 12 units "}
data: {"type":"text-delta","id":"t1","delta":"left."}
data: {"type":"text-end","id":"t1"}
data: {"type":"finish"}
data: [DONE]
```

External agents reach the screen the same way: the ACP adapter has its own translator into this format. That is why their replies look alike.

### Web app: one extra hop

Browsers block many direct calls from a web page to another service. So the web app sends the model request to your backend, which forwards it. The real destination travels in a header:

```http Source-derived shape; values are placeholders
POST https://your-host/v1/proxy
X-Proxy-Target-Url: https://api.provider.example/v1/chat/completions
X-Proxy-Passthrough-Authorization: Bearer <your provider key>
```

Desktop and mobile call providers directly by default. A custom model on your own machine (`localhost`) is called directly on every platform, because "localhost" on the server would mean the server.

:::details Deeper: why run the agent inside the browser?
Upstream's [harness notes](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/docs/internals/architecture/in-browser-agent-harness.md) describe a real coding agent with `bash`, `read`, `write` and `edit` tools over a virtual file system in the tab. No server executes anything.

What this buys: a model can write a script, run it and correct itself, with nothing to install and no execution server to pay for or secure. Each conversation gets its own folder that those tools cannot leave.

What it costs: the shell has no network and no Python. Libraries written for Node.js need stand-ins to run in a browser. The folder restriction does **not** restrict MCP or integration tools, which can reach the network. Built-in tools run automatically, which upstream records as a product decision rather than something the sandbox makes safe.

The roadmap's "Choose where your agent works" is about offering other places to execute. That is planned, not built.
:::

:::details Deeper: two engines behind one adapter
Not every model uses the Pi loop. This is the deciding function:

```ts Source excerpt: src/acp/built-in-model-support.ts
export const isPiModelCandidate = (model: Pick<Model, 'provider' | 'toolUsage'>): boolean =>
  piProviders.has(model.provider) && (model.provider === 'tinfoil' || model.toolUsage !== 0)
```

Eligible providers go to Pi unless the model is marked as unable to use tools. Those, and some models Pi cannot configure, fall back to an older pipeline in `src/ai/fetch.ts`. A change to prompting or tool handling may therefore need testing on **both** paths. [Source](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/src/acp/built-in-model-support.ts#L27).
:::

:::details Deeper: when the app refuses to retry
The app retries some failures automatically, but not a lost connection to an agent. The [chat runtime notes](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/docs/internals/architecture/chat-runtime.md) give the reason: the agent may already have performed side effects, so only the user may resubmit. If an agent sent an email and then the connection dropped, a blind retry could send it twice. Keep this rule in mind if you design anything that runs tasks unattended.
:::

### Exercise: trace it yourself

Reading code is the point here, not running it. This clones upstream at the commit these lessons use.

```bash Run in Git Bash, outside your Learning Hub folder
git clone https://github.com/thunderbird/thunderbolt upstream-thunderbolt
cd upstream-thunderbolt
git checkout b9a7973
grep -n "createAgentRoutingFetch = " -A8 src/chats/chat-instance.ts
grep -n "await saveMessages({ id, messages: requestMessages\|tryConsumeRequest\|route.adapter.fetch" src/chats/chat-instance.ts
```

Write down which of the three events in the second search happens first, second and third. Then predict: if the network is unplugged when you press Send, is your message in the local database?

### Check your understanding

The model asks for a tool twice, one after the other, before answering. How many times did the model receive your original question?

:::details Compare your reasoning
Three times: the first call, the call carrying the first tool result, and the call carrying the second. The model remembers nothing between calls, so each one includes the conversation so far. This is why long tool-using turns cost more than their visible reply suggests. Providers may cache the repeated part and charge less for it.
:::

:::details What this lesson rests on
- **Source observation:** `chat-instance.ts`, `retry-budget.ts`, `built-in-adapter.ts`, `pi-to-aisdk-stream.ts`, `proxy-protocol.ts` and the upstream architecture notes, all at commit `b9a7973`.
- **Documented:** direct versus relayed requests, [FAQ](https://www.thunderbolt.io/docs/faq/); product overview, [Introduction](https://www.thunderbolt.io/docs/).
- **Conceptual:** the request body, stream values and SKU tool.
- **Not personally tested:** no traffic was captured from a running instance, and the answer to the unplugged-network prediction was not tried.
:::

## Lesson 1.3 — Where your data goes, and who pays {lesson-1.2}

"Self-hosted" and "encrypted" sound like they settle privacy. They answer only part of it. Ask two separate questions about any piece of data: where is it **stored**, and who **sees it in use**?

### Local-first, then optional sync

**Local-first** means each device keeps a full database and reads and writes it before anything else. The server holds a second copy that lets your other devices catch up. Sync is per device, and off until device setup finishes.

![Three zones. Your device holds readable chats, API keys and files. Your deployment server stores encrypted synced content and may relay requests. A model provider receives the readable prompt.](../../assets/diagrams/t1-boundaries.svg)
*Storage is one question; who can read a request while it is being answered is another.*

### What end-to-end encryption covers

**End-to-end encryption (E2EE)** means your device encrypts content before uploading it, and the server never gets a usable key. The server stores ciphertext: bytes it cannot read. The documented exception is an organization that turns on key escrow, a recovery copy of the keys held by the organization.

It covers chosen database columns, not everything. This is the source's own list, shortened:

```ts Source excerpt, selected entries: shared/e2ee-types.ts
export const encryptedColumnsMap = {
  settings: ['value'],
  chat_threads: ['title'],
  chat_messages: ['content', 'parts', 'cache', 'metadata'],
  models: ['name', 'model', 'url', 'provider_connection_id', 'vendor', 'description'],
  projects: ['name', 'description', 'instructions'],
  agents: ['name', 'url', 'description'],
  // ...
}
```

Record IDs, timestamps, ordering and deletion flags are not protected this way, so an operator can see **that** and **when** someone used the app. [Full map](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/shared/e2ee-types.ts#L159).

> The official pages disagree. The Introduction says deployments support **optional** E2EE. The FAQ and Security pages say it is **always on**. The backend source sets `e2eeEnabled: true` with no setting to turn it off, which matches the FAQ.

That is worth remembering as a method: when two documents conflict, find the code that decides. Here it is [one line](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/backend/src/api/config.ts#L103). One documented exception: rows synced in plain text before an old deployment upgraded are not re-encrypted.

### Encrypted storage is not a private conversation

To answer you, a model has to read your prompt. So encryption of stored data says nothing about these:

| Route | Who can read the prompt while it is answered |
| --- | --- |
| Model on your own machine | Your machine |
| Cloud provider with your key, desktop or mobile default | That provider |
| Cloud provider with your key, web app or Cloud Proxy | Your server passes it through (documented as not stored), and the provider |
| Managed **confidential** model | Designed so that only a sealed hardware environment reads it, not your server or the vendor |
| Managed Anthropic model | Your server relays it, and Anthropic receives it |
| External agent | That agent, and whatever services it calls, under its own rules |

A **confidential** model runs inside a hardware enclave: an isolated area of a processor that the machine's operator cannot look into. The app checks the enclave's identity (called attestation) before sending. That is a documented design claim; verifying it would be a security review, which this lesson is not.

Web search is a separate exit: if the model searches, the query reaches a search provider.

### Keys and files stay put

Your provider API keys, the MCP servers you add with their credentials, agent credentials and attached files are stored on the device and are **not synced**. Add a model on your laptop and your phone will list it but ask for the key again. An attachment is missing on your other devices. A data export can contain keys, so treat an export like a password file. (Keys an administrator enters for the whole organization are different: the server stores those.)

Revoking a lost device is **not a remote wipe**. It cuts off future access; the local copy is cleared only if the device connects again.

### Who pays for an answer

| Route | Who is billed | Limit |
| --- | --- | --- |
| Your own provider key | You, at the provider's prices | Thunderbolt does not meter it |
| Local model | Nobody per request; you supply hardware and power | Your hardware |
| Managed model | Whoever runs the deployment | Rolling spend limits per account |
| External agent | Decided on the agent's side | Not controlled by Thunderbolt's model limits |

The documented default limits for a signed-in account are $15 per 5 hours and $75 per 7 days; an anonymous session gets $0.10 and $0.60. An operator can override them.

```ini Server environment for managed models (placeholders)
ANTHROPIC_API_KEY=sk-placeholder
TINFOIL_API_KEY=placeholder
INFERENCE_QUOTA_REGISTERED_5H_CENTS=500
```

The two keys are imported into the database the first time the server sees them. Lesson 1.4 shows why that matters.

:::details Deeper: why keys are deliberately not synced
Syncing a key would put copies on the server and on every device, so one compromised point would expose your provider account. Keeping it local trades convenience (entering it again) for a smaller blast radius. The same reasoning explains why MCP server entries you add are device-local in full: an entry without its credential could not connect anyway.

The roadmap's "Temporary chats and retention controls" and "Switch between workspaces" both touch this boundary. Designing either means deciding, for each new piece of data, whether it syncs, whether it is encrypted, and what deleting it must remove.
:::

### Check your understanding

On the web app, using their own cloud provider key with sync on, someone pastes a confidential price list into a chat. Name every party that handles the readable text, and what the server's database holds.

:::details Compare your reasoning
The browser holds it readable in the local database. The deployment's backend handles it readable while relaying, without storing it. The provider receives it readable and applies its own retention terms. The server database holds the encrypted message content, plus unencrypted facts such as timestamps. "It is end-to-end encrypted" would have been a misleading answer on its own.
:::

:::details What this lesson rests on
- **Documented:** [FAQ](https://www.thunderbolt.io/docs/faq/), [Security and Privacy](https://www.thunderbolt.io/docs/admin/security-and-privacy/), [Models](https://www.thunderbolt.io/docs/self-hosting/models/), [Introduction](https://www.thunderbolt.io/docs/).
- **Source observation:** the encrypted columns and the fixed E2EE flag, commit `b9a7973`.
- **Conceptual:** the diagram and the price-list scenario.
- **Not personally tested:** no encryption, relay or billing behavior was verified on a running system.
:::

## Lesson 1.4 — When something breaks, find the failing boundary {lesson-1.3}

"Chat is broken" is a symptom shared by a dozen causes. You now know the parts, so you can ask a better question: **what is the last step that still works?**

![A ladder of checks: the app loads, the API answers, configuration is as expected, the database, sync and model probes pass, then the user's own route to their model. Stop at the first failing step.](../../assets/diagrams/t1-diagnose.svg)
*Work downward and stop at the first failure. Each passing check rules out only what it actually exercises.*

### Read what a check really proves

`GET /v1/health` needs no sign-in:

```bash Read-only check
curl -i https://your-host/v1/health
```

```json Response body
{ "status": "ok" }
```

That response is a [fixed value in the source](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/backend/src/api/routes.ts#L76). It proves the API process is receiving and answering HTTP. It does not prove the database, sync or any model works.

`GET /v1/config` also needs no sign-in and shows what the apps are told: whether the built-in agent is enabled (`builtInAgentEnabled`), whether users may add agents (`allowCustomAgents`), the sign-in mode (`authMode`), and the minimum app version.

The deeper probes need a secret, `MONITORING_TOKEN`, set on the server:

```bash Read-only checks; never paste the token into a ticket or chat
curl -i -H "Authorization: Bearer $MONITORING_TOKEN" https://your-host/v1/health/database
curl -i -H "Authorization: Bearer $MONITORING_TOKEN" https://your-host/v1/health/powersync
curl -i -H "Authorization: Bearer $MONITORING_TOKEN" https://your-host/v1/health/models
```

`powersync` is the synchronization service.

| Response | Meaning | Says nothing about |
| --- | --- | --- |
| `403` Monitoring token not configured | The server has no token set | Whether the dependency is healthy |
| `401` Unauthorized | Your token is wrong | Whether the dependency is healthy |
| `503` with `"status": "failed"` | The probe ran and the dependency failed or is not configured | Other dependencies |
| `200` with `"status": "ok"` | That one dependency answered | A user's own key, device or network |

The last cell is the trap. The models probe sends a test message to the **deployment's** models with the **server's** keys. It cannot test a key stored only on someone's laptop. [Source](https://github.com/thunderbird/thunderbolt/blob/b9a79734d6f65696e2b0c4f9a63177f2586ee681/backend/src/api/health.ts#L46).

### Read the error's shape

For managed models, the status and body say which gate rejected the request:

| What you see | Which gate | What to look at |
| --- | --- | --- |
| `429` with `INFERENCE_QUOTA_EXCEEDED` | Spend limit | The account's rolling windows |
| `429` with a plain "Too many requests" message | Request rate limit | Request volume, proxy configuration |
| `503` with `INFERENCE_PRICE_UNAVAILABLE` | No price recorded for the model | Server configuration |
| `404` with `ORG_MODEL_UNAVAILABLE` | Model removed, off or not allowed for this user | The admin model list |

Two different problems share status `429`. Read the body, not only the number.

### Settings that do not take effect

Server settings are read once, at startup, so restart after changing them. Provider keys have a second rule that catches people: the server copies `ANTHROPIC_API_KEY` and similar into its database the **first** time it sees them. After that the database wins. Editing the variable and restarting does nothing; the log records `deployment_env_ignored`, and the key must be changed under Admin, Connections.

### Worked example

"Chat fails in the web app with my local Ollama model. My colleague on the same deployment can chat."

1. The app loads and signs in, so the frontend and sign-in path work.
2. Your colleague can chat, so the API is up. Ask which model they use. It may take a completely different route.
3. A `localhost` model is called directly from your browser. The server is not on this path, so its health checks cannot help.
4. Check on your machine: is Ollama running, and does it accept requests from the app's web address? Browsers enforce this through a rule called CORS. That is general browser behavior, so confirm it in the browser's developer console instead of assuming.

The first useful evidence is in the browser's network tab, not in a server restart.

### Debugging exercise

For each case, write the boundary you suspect and the next read-only check. Do this before opening the answers.

1. `/v1/health` returns ok. Every managed model fails for every user. A model using your own key works.
2. An administrator replaced `ANTHROPIC_API_KEY` in the environment and restarted. Requests still behave as if the old key were in use.
3. New chats appear on a laptop but never on the same person's phone.

:::details Compare your reasoning
1. The deployment's side of managed inference: its provider connections, prices or account limits. Run the models probe and read the response body of a failing request. Your own key working through the web app suggests sign-in and the relay are fine.
2. The environment value is ignored after the first import. Look for `deployment_env_ignored` in the backend log and inspect Admin, Connections.
3. Sync, not inference. Confirm sync is on and device setup finished on **both** devices, including approval of the phone. Then run the `powersync` probe. Attached files would be missing even when sync is healthy.
:::

### Practicing against a real server

The [Docker Compose guide](https://www.thunderbolt.io/docs/self-hosting/docker-compose/) runs the whole stack on one machine at no license cost. It is optional, needs Docker and a reasonably capable computer, and was not tried while preparing this module. Never point experiments at a deployment other people use.

:::details What this lesson rests on
- **Documented:** [Troubleshooting](https://www.thunderbolt.io/docs/troubleshooting/), [Models](https://www.thunderbolt.io/docs/self-hosting/models/).
- **Source observation:** health routes, error bodies and key import from the upstream source and managed-inference notes, commit `b9a7973`.
- **Conceptual:** the worked case and the three exercise cases.
- **Not personally tested:** no probe was run against a live deployment.
:::

## Exercise 01 — Start Here comprehension
1. If the model changes but the workspace remains the same, which responsibilities remain with the workspace?
2. Why might a local database still contain readable information even if server-side data is encrypted?
3. What evidence would distinguish failed inference from failed authentication?

## Exercise 02 — Explain it out loud
Answer in your own words, without copying lesson sentences. Aim for what you could say aloud and defend against a follow-up question.

1. A colleague asks: "Is Thunderbolt an AI model?" Answer in under a minute, naming the parts and who supplies each.
2. Walk through what happens between pressing Send and seeing a reply that used one tool. Say which steps happen on the device.
3. A customer says: "You told us it's end-to-end encrypted, so no one can read our prompts." What is right, what is wrong, and what would you ask about their setup?
4. Pick one roadmap item. Which boundary from this module would it change, and what question would you need answered before designing it? Treat the item as planned, not existing.
