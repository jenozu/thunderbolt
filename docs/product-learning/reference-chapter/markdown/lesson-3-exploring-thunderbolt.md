# Lesson 3: Exploring Thunderbolt

In this lesson you'll set Thunderbolt up, learn your way around, and finish one small piece of real work. Have the app open beside you if you can. If not, the pictures show each step.

### First, from memory

You're about to use a cloud model with your own key. Where will your chat be kept, and where will your question go?

*When you have an answer, compare it with “First, from memory” under Answers at the end of this lesson.*

## Before you begin: choose your AI

You need one of these. If you're unsure, take the first; you can add the others later.

| Route | What you need | Good to know |
| --- | --- | --- |
| A company's model | An account and API key with OpenAI, Anthropic or similar. For OpenRouter, which offers many companies' models, you can sign in instead | Usually pay for what you use. Set a spending limit on the company's site first |
| A local model | The free program Ollama, with one model downloaded in it, and Thunderbolt's desktop app | No charge per question. Slower on older computers |
| Your organization's | The address and sign-in from whoever runs it | Models may already be there. Skip to “A tour of the main screen” |

In the pictures below, the model is called *Request Recorder*. It's a stand-in used to make this lesson, not a real AI, and you can't download it. Where you see that name, you'll see your own model.

## Step 1. Get in

Download the desktop app from [thunderbolt.io/download](https://www.thunderbolt.io/download/), or open [app.thunderbolt.io](https://app.thunderbolt.io/) in a browser. Choose the desktop app if you can, since some providers won't connect from a browser. The first screen is a welcome.

![The welcome screen: Private, Customizable, Open Source, a checkbox to agree to the privacy policy and terms, and a Continue button.](../html/img/welcome.webp)

*You may recognize these three lines. They're Lesson 2's three promises in different words.*

Read the two linked documents, and if you're happy with them, tick the box and continue. You'll then be offered two ways forward. **Use my own provider** needs no Thunderbolt account. **Continue with email** asks for a place on Thunderbolt's own service, which has a waiting list. Choose your own provider. The setup screens will offer to connect one, and if you skip that, Step 2 shows how to do it later.

## Step 2. Give it an AI

Click the gear at the top of the sidebar, choose **Connections**, then the **+** button.

![Settings, Connections page, with a New Connection panel listing MCP server, OpenAI-compatible model provider, Anthropic, Brave, Exa, Google, Microsoft, OpenAI, OpenRouter and others, each labelled Models, Search, Productivity or Memory.](../html/img/connections.webp)

*The grey labels on the right tell you what each connection provides: models, web search, your work accounts, or memory.*

**For a company's model**, choose its name, then sign in or paste your key.

**For a local model**, choose *OpenAI-compatible model provider*. The name is confusing, because OpenAI isn't involved. Its way of passing messages became a common standard, and Ollama speaks it too. Name the connection “My computer”, enter `http://localhost:11434/v1` as the address, and leave the key empty. The word *localhost* means “this same machine”.

Now open **Models** in the same sidebar, press **+**, pick your connection, tick the model you want, and press **Add models**.

![Settings, Models page, with an Add Model panel. The connection My computer is selected and one model is ticked in the list below it.](../html/img/addmodel.webp)

*First the connection, then the models it offers.*

Why two steps instead of one? A **provider** is whoever runs the models, and one provider usually offers several. The connection is how you reach the provider. The model is which of its AIs you'd like. You connect once and can add as many models as you want.

## Step 3. A tour of the main screen

Click the speech bubble at the top to return to your chats. Match each number with its description below.

![Thunderbolt's new chat screen with numbered markers on its eight main parts.](../html/img/chat-numbered.webp)

1. **Agent menu.** Who handles the chat. Leave it on Thunderbolt for now.
2. **Project menu.** Which project this chat belongs to, if any.
3. **Projects and chats.** Your saved work, with chats grouped under their projects.
4. **Message box.** Type here. Press / to see your skills. When it's empty, the round button starts a voice conversation.
5. **Model menu.** Which AI writes the answer. You can change it part-way through a chat.
6. **Add.** Attach a file, or reach your connections.
7. **Skill shortcuts.** One-click versions of the skills you use most.
8. **Settings.** The gear. The magnifying glass beside it searches your past work.

Most of the time you'll only use the message box. The two menus to understand are **5**, the model, and **1**, the agent. They sound alike, and Lesson 4 is largely about the difference. For now, leave the agent set to *Thunderbolt*.

## Step 4. Do something real

Ask an AI for a volunteer notice with no background and you'll get a generic one. You could explain your organization every time, or you could explain it once.

That's what a **project** is for: a folder of related chats, with instructions that every chat in it follows. In the sidebar, open the menu beside **Projects**, choose **New project** and name it *Tool Library*. Then right-click its name (or use its **⋯** menu), choose **Edit**, and add instructions like these:

```text
We are a volunteer-run tool library. Write in Canadian English. Use plain language. Never include a member's full name in anything you draft.
```

![Project settings window with name, description and the instructions filled in.](../html/img/project.webp)

Notice what makes these good instructions. Each one is true of *everything* you'll do in this project, and each is specific enough that you could check whether it was followed. “Be professional” would fail that test.

Now start a new chat inside the project and send:

```text
Draft a note to volunteers: Saturday drop-off now starts at 10 a.m.
```

Read the answer against your instructions. Is it plain? Did it invent a street address or a contact you never gave? Models fill gaps with plausible guesses, so checking for invented details is the habit that matters most. If something's off, send a follow-up: “Take out the phone number. We don't have one.”

## Step 5. Save the way you like it done

Suppose you want every volunteer note to follow the same pattern: what changed, what to do, who to contact. You wouldn't put that in the project, because it would get in the way when you're working on the grant. You want it available when needed. That's a **skill**: saved instructions with a name.

Go to the gear, then **Skills**, then **+**. You'll fill in a name, a short version of the name for typing (its *slug*), a description, and the instructions.

![The Skills settings page listing built-in skills such as Research and Daily Brief, with a new skill called Volunteer Update open on the right showing its description and instructions.](../html/img/skill.webp)

*A finished skill beside some of the built-in ones.*

Take care over the description. It's how the AI decides *on its own* whether this skill fits what you've asked. “Volunteer stuff” gives it little to go on. “Use when I ask for a message to our volunteers about schedules, events or changes” tells it when to act.

To use the skill yourself, type `/volunteer-update` in the message box and then your request.

### Project, skill or memory?

There's a third place for lasting information. **Memory** is a short document about you that all your chats can see. To choose between the three, ask *when* the information should apply.

| Put it in | When it applies | For example |
| --- | --- | --- |
| Project | Always, but only for this work | “We are a volunteer-run tool library.” |
| Skill | Only for this kind of task | “Lead with what changed.” |
| Memory | Everywhere, because it's about you | “I prefer metric units.” |

## Where would you put it?

**Question 1.** “This is the kitchen renovation. Our budget is $18,000.”

- A. Project
- B. Skill
- C. Memory

**Question 2.** “When I share meeting notes, list the decisions first, then who owes what.”

- A. Project
- B. Skill
- C. Memory

**Question 3.** “I'm colour-blind, so don't rely on red and green in charts.”

- A. Project
- B. Skill
- C. Memory

## Step 6. Find it again next month

Press **Ctrl K**, or **Cmd K** on a Mac, and type a word you remember using.

![The search box with the word drill typed, showing one matching message with the word highlighted.](../html/img/search.webp)

Remember that it matches words, not meanings. This works best if you name things in your messages the way you'll later think of them.

## If something goes wrong

| What you see | What it means | What to do |
| --- | --- | --- |
| “API key not configured” | This device has no key for that model | Add it under Connections. Keys never copy between devices |
| It says it can't search the web | No search service is connected | Connect one, such as Exa, Brave or Tavily |
| “Context Window Exceeded” | The conversation is too long for this model | Start a new chat. Lesson 4 explains why |
| “Too many requests” | The provider wants you to slow down | Wait a little. Retrying at once makes it worse |

### Practise with your own work

Now do it without the script, using something you actually need this week. Nothing confidential for a first try.

- [ ] Create a project with two or three instructions you could check
- [ ] Ask for something you need, and find one thing to correct
- [ ] Turn a repeated request into a skill with a clear description
- [ ] Find an old message with Ctrl K or Cmd K
- [ ] Open Preferences and decide about usage reporting

Official guides: [Chat](https://www.thunderbolt.io/docs/using/chat/), [Projects](https://www.thunderbolt.io/docs/using/projects/), [Skills](https://www.thunderbolt.io/docs/using/skills/), [Memory](https://www.thunderbolt.io/docs/using/memory/), [Connections](https://www.thunderbolt.io/docs/using/connections/).

## Answers

**First, from memory.** It's kept on your device. The question goes to the company that runs the model.

**Question 1: A.** It matters to every chat about the renovation and to nothing else. If you chose something else: Would you want this mentioned while planning a birthday party? Or only when you do one kind of task?

**Question 2: B.** It's a way of doing one kind of task, whatever the subject. If you chose something else: It applies only when you share meeting notes, but across all your projects. Which one is called on when needed?

**Question 3: C.** It's about you, and it's true everywhere. If you chose something else: Is there any project where this would stop being true?
