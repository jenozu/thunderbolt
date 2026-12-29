# Lesson 4: How Thunderbolt works

You'll follow one message from your keyboard to the AI and back. By the end you'll be able to explain models, providers, tools and agents, and use them to work out why something isn't behaving.

### First, from memory

In Lesson 3 you met a project, a skill and a memory. When does each one apply? And what's the difference between a provider and a model?

*When you have an answer, compare it with “First, from memory” under Answers at the end of this lesson.*

Something in Lesson 3 should strike you as odd. You typed about a dozen words about Saturday drop-off. You didn't mention Canadian English, or that you're a volunteer group. Yet the model could follow those rules. How did it know?

To find out, we connected Thunderbolt to a stand-in that does nothing except write down whatever it receives. Then we sent that same message from the Tool Library project. The message was 67 characters long.

**Take a guess.** Roughly how much text did Thunderbolt send along with those 67 characters?

- Nothing extra
- A few sentences
- About a page
- Several pages

## The model remembers nothing

All that extra text is there because of a surprising fact. **A model has no memory between messages.** It doesn't know you, your project, or what you asked a minute ago. Each time, it starts blank, reads whatever it's given, and writes a reply.

So the workspace has a bigger job than showing a chat window. Every time you press Send, Thunderbolt packs an envelope with everything the model will need. The contents of that envelope are called the **context**.

### Open the envelope

These excerpts come from the real one. Read each layer, and look for the two things *you* wrote in Lesson 3.

**Who the assistant is** (from Thunderbolt)

```text
You are Thunderbolt's executive assistant, using the **Request Recorder** model.
```

Thunderbolt introduces the job and names the model. Several general rules follow, such as never inventing information.

**Your project** (from you)

```text
# Project: Tool Library
We are a volunteer-run tool library. Write in Canadian English. Use plain language. Never include a member's full name in anything you draft.
```

Your own words, copied in exactly.

**The list of skills** (from Thunderbolt and you)

```text
- research: Use this skill when the user wants an exhaustive, multi-source deep dive…
- volunteer-update: Use when I ask for a message to our volunteers about schedules, events or changes.
```

One line per skill. Yours sits among the built-in ones. Now you can see why the description matters so much.

**The date and time** (from Thunderbolt)

```text
Current date/time: Monday, December 28, 2026
```

A model has no clock. Without this line it couldn't work out what “Saturday” means.

**The tools it may ask for** (from Thunderbolt)

```text
skill · save_memory · search_project_chats · run_office_script · and 8 more
```

A menu of actions. We come to these next.

**Your message** (from you)

```text
Draft a note to volunteers: Saturday drop-off now starts at 10 a.m.
```

All 67 characters of it.

There's your answer about Canadian English. The model didn't remember your project. Thunderbolt put your instructions in the envelope, as it will every single time.

Did you spot what happened to your skill? Only its *description* was sent. The instructions themselves stayed behind. That keeps the envelope small, but it means the model knows the skill exists without knowing what it says. If it wants the rest, it has to ask.

## The model can ask for things

A model can only produce text. It can't open a file, search your chats or check a calendar. What it *can* do is reply, in effect, “Before I answer, please run this for me.” That's a **tool call**. A **tool** is an action the app is prepared to carry out for the model, and the envelope includes a list of them.

Follow what happened with the volunteer note.

### One message, step by step

1. **You press Send.** (You) Your message goes no further than the app for the moment. `Draft a note to volunteers…`
2. **Thunderbolt packs the envelope.** (Thunderbolt) It adds your project instructions, the skill list, the tools and the date, and sends it to the model.
3. **The model asks for something.** (Model) It has seen that a skill called volunteer-update fits this request, but hasn't seen what it says. So instead of answering, it returns a tool call. `skill { "name": "volunteer-update" }`
4. **Thunderbolt does the work.** (Thunderbolt) It looks up the skill on your device and sends the envelope again, now with the result added. `Write a short message to volunteers. Lead with what changed, then what they need to do, then who to contact…`
5. **The model writes.** (Model) With the full instructions in front of it, it needs nothing more, so it replies with the finished note.
6. **You read the answer.** (You) Two trips to the model took place. You saw one reply. (Our stand-in was set up to make this tool call; a real model decides for itself. The messages shown are the ones Thunderbolt exchanged.)

In the app, all of this shrinks to one quiet line, *Completed 1 step*. Click such a line whenever you want to see what was done on the way to an answer.

![A chat with the message about Saturday drop-off, an expanded line reading Completed 1 step with Skill listed under it, and then the stand-in's reply.](../html/img/step.webp)

*The same exchange in Thunderbolt. The reply is the stand-in's placeholder; a real model would write the note here.*

Look at who did what. The model *decided*. Thunderbolt *acted*. That division is a safety feature: the model can only use the tools it's been offered, and only through the app.

## What an agent is

You now have everything you need for a word that is often made to sound mysterious.

> **An agent is a model, plus instructions, plus tools, run in a loop: decide, act, look at the result, and repeat until the job is done.**

One question might take a single trip around the loop. “Compare our loans with last year's and draft a report” might take ten. Thunderbolt has its own built-in agent, simply called *Thunderbolt*, and that's what you've been using. Settings is even organized this way. Look at the middle heading:

![The settings sidebar with three groups: Agents; What agents use, containing Skills, Memory, Connections, Models and Search; and Settings, containing Preferences and Devices.](../html/img/settings.webp)

*“What agents use”: skills, memory, connections, models and search. Before Lesson 1 this was probably jargon. Now it's a parts list.*

## Why long chats become slow and costly

Next we sent a follow-up: “Make it shorter.” If the model remembers nothing, how could it know what “it” is?

By now you can predict it. Thunderbolt sent the *whole conversation again*: your first message, the tool request, the result, the reply, and then “Make it shorter.” Every turn resends all the turns before it.

That explains three things at once. Long chats cost more, since providers charge by how much text is read as well as written. Each model has a limit on how much it can take in, its **context window**, and passing it causes the “Context Window Exceeded” error from Lesson 3. And starting a new chat for a new topic is a good habit, because it empties the envelope.

## Swapping the whole agent

So far, choosing a *model* has meant changing who does the thinking inside Thunderbolt's own agent. The menu at the top left goes further. It hands the entire chat to a different agent, such as Claude Code, Codex, or one your company has built.

![The Choose agent menu open at the top of a chat, listing Thunderbolt and Add Agent.](../html/img/agent.webp)

That agent is a separate program with its own loop. It arrives with its own model and its own tools, much as a contractor turns up with their own van. Thunderbolt becomes the window you talk through.

|  | Thunderbolt's agent | An outside agent |
| --- | --- | --- |
| Model | The one you pick | Its own. The model menu disappears |
| Tools | Built-in ones, plus your connections | Its own. It can't use your connections |
| Your skills and project instructions | Used | Passed along to it |
| Your memory and other chats | Available, if you allow it | Not available to it |
| Permission | Connected tools run without asking each time | When it asks to act, you get a prompt in the chat |

### Two abbreviations you can now read

These connections work across products because of two shared standards. Their names look alike, but they do opposite jobs.

**MCP**, the Model Context Protocol, gives your agent *more tools*. You add a wiki or a ticket system, and its actions join the list in the envelope.

**ACP**, the Agent Client Protocol, brings in *a different agent* altogether. MCP hands your worker a new tool. ACP changes the worker.

## The road the envelope takes

One part is left: how the envelope reaches the provider. Lesson 2 told you *who* receives it. The route depends on which version of Thunderbolt you use.

- **Desktop app:** it goes straight from your computer to the provider, unless you turn on a setting called Use Cloud Proxy.
- **Browser, signed in:** it passes through your Thunderbolt server, because many providers don't accept requests straight from a web page. The documentation says the server doesn't store your key.
- **Browser, not signed in:** the page contacts the provider itself, which works only with providers that allow it.
- **Local model:** it never leaves your machine.

Syncing is a separate system. It copies your chats to your other devices in encrypted form, and it leaves out your keys and your MCP tool servers on purpose. That small fact explains many “it works on my laptop but not my phone” puzzles.

## Work out what's wrong

Understanding shows when you can explain something you haven't seen before. Settle on your own answer before you read the choices.

**Question 1.** You connect your company wiki by MCP. It works in your usual chats. In a chat using Claude Code, the agent says it has no wiki. Why?

- A. The wiki connection has failed
- B. An outside agent uses its own tools, not your connections
- C. The model is too small

**Question 2.** You add a model and its key on your laptop. The model appears on your phone, but can't be used there.

- A. Keys never sync, so the phone needs its own
- B. The phone has run out of space
- C. The provider blocks phones

**Question 3.** In a project chat you ask, “What did we decide about cost?” It finds nothing, though you settled it last week in another chat. In that chat you wrote “pricing”.

- A. Projects can't see their other chats
- B. The model forgot
- C. The search looks for matching words

**Question 4.** After two hours in one chat, replies get slower and dearer, although your questions are short.

- A. Your account is being charged twice
- B. Each turn resends the whole conversation
- C. The model is learning about you

## Now explain it yourself

Choose a question you'd really ask, and explain what happens from Send to answer. Do it twice: once for a relative who has never used AI, and once for a developer. Don't scroll up until you've tried.

*When you have an answer, compare it with “Explain it yourself” under Answers at the end of this lesson.*

## Where this leads

You said you'd like to work on Thunderbolt's own features one day. Look at three items from its [public roadmap](https://www.thunderbolt.io/roadmap/), all planned for early 2027 and none available yet, and notice that you can already read them.

- **Create your own agents.** You know what goes into one: a model, instructions, tools and a loop.
- **Token and cost tracking.** You know why cost climbs as a chat grows.
- **Background agents.** The same loop, started by a schedule or an event instead of the Send button. Which raises a good question: who approves its actions if you aren't there?

If a question like that last one interests you, you're ready for the next chapter.

Official guides: [Connections and agents](https://www.thunderbolt.io/docs/using/connections/), [Customize](https://www.thunderbolt.io/docs/customize/), [FAQ](https://www.thunderbolt.io/docs/faq/). For the code itself: [architecture notes on GitHub](https://github.com/thunderbird/thunderbolt/tree/main/docs/internals/architecture).

## Answers

**First, from memory.** A project applies to all its chats, a skill to one kind of task, memory everywhere. A provider runs models; a model is one particular AI that it offers.

**Take a guess.** Several pages. About 13,750 characters of instructions, over 2,100 words, plus descriptions of 12 tools. Your message was a tiny part of what the model read.

**Question 1: B.** You changed the worker, and this one brought its own tools. You'd add the wiki on Claude Code's side. If you chose something else: It still works elsewhere, so the connection is fine. What changes when you swap the agent rather than the model?

**Question 2: A.** The model entry syncs and the secret doesn't. Enter the key once on the phone. If you chose something else: Part of the information arrived and part didn't. Which part would you be careful about copying?

**Question 3: C.** “Cost” and “pricing” mean the same to you, but the search only compares words. Ask again with the word you used. If you chose something else: The model never remembered in the first place, and a project can search its other chats. So how does that search work?

**Question 4: B.** The envelope keeps growing. Start a new chat and carry over only what matters. If you chose something else: What goes into the envelope besides your latest question?

**Explain it yourself.** **For a relative.** “Thunderbolt is the app I type into. When I ask something, it bundles my question with notes about who I am and what I'm working on, and sends the bundle to an AI that I picked. Sometimes the AI asks the app to look something up first. Then it writes an answer. The AI forgets everything afterwards, so the app sends the notes again every time.”

**For a developer.** “It's a local-first client with a built-in agent. Each turn it assembles a system prompt, tool definitions and the message history, and sends them to the selected model. Tool calls are run by the client and fed back until the model returns a final answer. MCP adds tools to that agent. ACP lets you replace it with an external one, which brings its own model and tools.”

Check yours for four parts: the app, the bundle, the model, and the loop. If one's missing, that's the section to reread.
