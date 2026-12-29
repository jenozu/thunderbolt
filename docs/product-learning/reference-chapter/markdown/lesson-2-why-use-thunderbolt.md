# Lesson 2: Why use Thunderbolt?

By the end you'll be able to say what Thunderbolt gives you, what it asks of you in return, and whether it suits a particular person.

### First, from memory

What's the difference between a workspace and a model? Say it aloud before you look.

*When you have an answer, compare it with “First, from memory” under Answers at the end of this lesson.*

It would be easy to sell you Thunderbolt with a list of features: projects, memory, reusable instructions, links to your email. But open ChatGPT or Claude and you'll find projects, memory, reusable instructions and connected apps there too. A feature list won't tell you why anyone would choose this one.

A better question is *who gets to decide?* In a typical AI app, the company has already settled which models you can use, where your conversations are kept, and what the thing may connect to. Thunderbolt hands you those decisions. Its website groups them into three promises.

## Choose your AI

Go back to the tool library. For the grant, you could pick a top commercial model and accept paying a little for it. For the member feedback, you could pick a model that runs entirely on your own laptop. Both jobs happen in the same app, a menu apart.

There's a longer-term benefit as well. If a company raises its price or retires the model you like, you change one setting and carry on. Your chats and instructions don't move.

Here's what it asks of you. **Someone has to supply the AI, and usually that's you.** The common way is an **API key**: a long secret code from a company like OpenAI or Anthropic that lets another app use its models and bill your account for the amount you use. Treat it like a password.

This catches many people out: paying for ChatGPT or Claude every month generally doesn't cover this. The subscription pays for their app. Use through a key is a separate account with separate charges. (Some of Claude's higher plans do include a monthly key allowance, so check yours.)

The free way is a model on your own machine, called a **local model**. It costs nothing per question, but it needs a reasonably capable computer, and models small enough to fit are generally weaker than the big commercial ones.

## Bring your tools

A model on its own knows only what it learned in training and what you type. It can't see your calendar or today's news. Thunderbolt lets you connect such things: Google or Microsoft accounts, a web search service, or more specialized systems like a company's document library.

So instead of copying five emails into a chat, you can ask, “Which volunteers haven't replied about Saturday?” and the assistant can go and look.

What it asks of you is judgment. Connecting a tool gives the AI access to it. Once you've added a tool server and switched it on, its tools run whenever the model calls for them, and you aren't asked each time. Your control is the on/off switch. Connect what the work needs, and be slower to connect anything that can change or delete things.

## Keep your independence

This promise is the one people get wrong most often, so take it slowly. Two facts first:

- Your chats are stored **on your own device first**. If you turn on syncing to use several devices, they're scrambled before they leave, so the server holding the copy can't read them.
- The code is open, and an organization can run the whole system on its own servers.

From this, many people conclude that whatever they type stays private. That doesn't follow. Asking where a chat is *kept* is one question. Asking where it *goes to be answered* is another.

Think of a letter. You keep your copy in a drawer at home, locked. The letter still went to the person you posted it to. If you ask a model run by a company in the cloud, your question goes to that company, however safely your own copy is stored.

### Try it: where does the question go?

The member feedback contains names. Pick an AI, guess where that text would travel, then check.

**A company's model, with my key.** It goes to that company. The provider receives the full text, names included, and handles it under its own terms. Before sending member feedback this way you would read those terms, or remove the names. Who pays: you, at the provider's rates.

**A local model.** It stays on your computer. Nobody else receives it. The price is a weaker model. For summarizing complaints, that may be perfectly fine. Who pays: nobody, beyond your own hardware.

**A model on our own server.** It stays inside the organization's own network. This is the case Thunderbolt was built for. It takes someone with the skills to run it. Who pays: the organization, for its own computers.

**A model marked Private.** It goes to a sealed area of an outside computer. Models marked Private run where even the operator of the machine can't read the request, and the app checks the seal before sending. The text does leave your device, but in locked form. Who pays: whoever holds the account for that service.

> **Where it's kept and where it's answered are separate questions. The model you choose decides the second one.**

## Side by side

|  | Thunderbolt | A typical hosted app |
| --- | --- | --- |
| Which model | Your choice, chat by chat, from many companies or your own computer | The company's own range |
| Where chats are kept | Your device, plus an encrypted synced copy if you want one | The company's servers |
| Getting started | Supply an AI first | Sign in and type |
| Cost | App is free. You pay for the AI you use, or run a local one | Often a free tier, then a monthly fee |
| When something breaks | You, or whoever runs it for you, sort out the setup | The company runs everything |

## What isn't there yet

You'll explain Thunderbolt more convincingly if you know its rough edges. As of version 0.1.182:

- You can't edit a message once it's sent, or ask for a fresh version of a reply that worked. You send a follow-up.
- Search finds words, not meanings. Look for “cost” and you'll miss the chat where you wrote “price”.
- A project can't hold a shared set of documents. You attach files to the chat that needs them.
- Syncing between devices is still labelled a preview, and attached files don't sync.
- The app reports usage events to its makers unless you switch that off in Preferences. The documentation says these never include what you typed or the replies.

## Would you recommend it?

There's no trick here. Good advice sometimes means recommending something else.

**Question 1.** **Your aunt** wants to ask cooking questions on her phone. She hates setting things up.

- A. Good fit
- B. Suggest something else

**Question 2.** **A clinic** has its own IT staff, and patient notes may not leave its servers.

- A. Good fit
- B. Suggest something else

**Question 3.** **A freelancer** pays for two AI subscriptions and keeps pasting the same client brief into both. She's comfortable with settings.

- A. Worth trying
- B. Suggest something else

**Question 4.** **A journalist** wants to protect a source. He installs Thunderbolt and connects a large commercial model with his key. Is his question now kept from other companies?

- A. Yes
- B. No

### Your turn

Think of one real task from your own week. Which matters most for it: the best possible answer, keeping the text off other companies' computers, or low effort? Which kind of AI would you choose, and would you use Thunderbolt for it at all?

*When you have an answer, compare it with “Your turn” under Answers at the end of this lesson.*

## Answers

**First, from memory.** The workspace is the app where you type, organize and save. The model is what reads the question and writes the answer. Thunderbolt is a workspace.

**Question 1: B.** A hosted app is a better answer today. She'd gain nothing she cares about, and the phone apps aren't in public stores yet. If you chose something else: What would she gain by choosing a model? What would she have to do first? Weigh those two.

**Question 2: A.** This is who Thunderbolt was built for, as long as the model also runs on their servers. They'd still need their own legal and security review. If you chose something else: They have the staff to run it, and a firm rule about where text may travel. Reread “Who it's for” in Lesson 1.

**Question 3: A.** One project could hold the brief, with a choice of models beside it. Warn her that her subscriptions probably won't carry over: she'd pay by use through keys instead. If you chose something else: Her complaint is that her work is split between two sealed apps. What did Lesson 1 say about that?

**Question 4: B.** His chats are kept on his device, but each question goes to that company. He needs a local model, and for something this serious, advice from a security specialist. If you chose something else: You've found the most common mistake. Where is it kept? Where does it go to be answered?

**Your turn.** A specific task, one priority you put first, a model choice that follows from it, and something you gave up. “I'd use a local model for my health notes, and accept clumsier writing” is a strong answer. “Thunderbolt, because it's private” isn't yet: private from whom, using which model?
