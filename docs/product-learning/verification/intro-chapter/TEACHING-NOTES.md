# Thunderbolt chapter: teaching notes and verification

Dec 28, 2026 · @Andel OBryan

The old lessons taught you to be careful about Thunderbolt before they taught you what it is. The new chapter reverses that: every lesson starts from a problem, adds a few ideas, and ends with you explaining something. These notes hold everything that doesn’t belong in front of a learner.

## Why the old lessons were hard to learn from

Your reaction to the rewritten Lesson 1.1 was right, and the 16/18 score doesn’t contradict it. The rubric mostly rewarded accuracy, sourcing and assessment. None of its six dimensions asked whether a newcomer would understand it, and the reviewer said plainly that no beginner had been tested.

I read Lessons 1.1 to 1.7 on `main`, the rewrite in PR 23, the review in PR 24, the audit’s findings, and the main parts of the plan and standards.

- **It defines before it motivates.** The rewrite introduces client, workspace, model, inference, provider, external agent, tool and backend before the reader has a reason to want any of them.
- **It argues with a reviewer instead of talking to you.** Phrases such as “documented, observed, or planned” and the pinned commit link are notes about the lesson, left inside the lesson.
- **Its example has no stakes.** Nobody needs AI to turn “two shirts, a charger and a notebook” into a sentence. The example can’t show why model choice, tools or privacy matter.
- **It tests the wrong thing.** Learners classify evidence and list caveats. They’re never asked to use Thunderbolt or solve a problem with it.
- **The originals have the opposite fault.** Lesson 1.2 covers the three pillars in three bullets, and 1.3 covers benefits in a table. They’re clear, but there’s almost nothing there to learn.
- **They send you away.** Several lessons say to follow the official instructions, which is where you’d have gone without a course.

Worth keeping: Lesson 1.4’s traced shipping request and 1.5’s stock lookup. Both show a mechanism through one concrete case, which is the pattern Lesson 4 now uses.

## Learning progression

I kept your four lessons and their order. What changed is that one example, a volunteer tool library, runs through all of them, and each lesson leaves a question that the next one answers.

| Lesson | You can already | New ideas | You finish able to |
| --- | --- | --- | --- |
| 1. What is Thunderbolt? | Use a chat app | Workspace, model, a first idea of agent | Explain it in two sentences and correct “Mozilla’s ChatGPT” |
| 2. Why use it? | Separate the app from the AI | API key, local model, kept versus answered | Say who should and shouldn’t use it |
| 3. Exploring it | Choose a kind of AI | Provider, project, skill, memory | Set it up and finish one real task |
| 4. How it works | Use projects and skills | Context, tool call, agent loop, MCP and ACP | Explain a request end to end and diagnose faults |

Three ordering decisions matter most:

- **MCP and ACP wait until near the end of Lesson 4.** By then you’ve seen a tool run and an agent swapped, so each abbreviation names something familiar.
- **Provider waits until Lesson 3.** It means little until you’ve added a connection and then chosen a model from it.
- **Hosting, sign-in systems and encryption details are left out.** They belong in a later chapter on running Thunderbolt for other people.

## Method for future lessons

Paste this section into any future writing brief.

### Plan

1. **Write the last question first.** Decide what the learner will explain or do at the end, without help. Cut anything that doesn’t lead there.
2. **Name the wrong belief.** Find what a sensible beginner gets wrong, such as “stored on my device means private”. Build the lesson around correcting it.
3. **Pick a problem somebody would really have.** If the example wouldn’t matter to anyone, change it. Reuse the tool library where it fits.
4. **Allow about three new ideas,** four when learners meet them by using the app. If there are more, split the lesson.

### Write

1. Open with a short recall question from an earlier lesson, except in the first.
2. Set up the problem, then the idea, and only then its name.
3. Work one example in full and say why each step happens. Give less help on the next one.
4. Ask for a prediction before showing anything surprising.
5. When you use a comparison, say where it stops being true.
6. Use a picture only when it shows something the words can’t, and explain it right beside it.
7. Write wrong answers from real misunderstandings. Feedback should point to the reasoning and let the learner try again.
8. Finish with an explanation in the learner’s own words, then a model answer.

### Keep out of the lesson

Evidence labels, commit numbers, audit codes, “not tested” notes and rubric language all go in a companion document. One exception: tell the learner anything that affects what they’ll see or decide, in one plain sentence.

### Test before publishing

Give the lesson to one person who doesn’t know the subject. Afterwards, with the page closed, ask:

- [ ] What is this, and why would anyone want it?
- [ ] Here’s a situation the lesson didn’t mention. What would happen, and why?
- [ ] Where did you slow down or reread?

If they can’t answer the first two, revise the lesson, whatever a rubric says. Check facts separately. A lesson has to pass both.

### Review schedule

Reopen the Lesson 4 fault-finding questions after two days, a week and a month. Answer before looking. Recalling something after a gap helps you remember it far better than rereading.

## Visuals and interactive elements

### In the chapter now

| Lesson | Element | What it teaches |
| --- | --- | --- |
| 1 | Screenshot of the empty app | An app without a model can’t answer |
| 1 | “Change the AI” switcher | What changes and what stays |
| 2 | “Where does the question go?” chooser | Kept and answered are different questions |
| 2 | Four recommendation cases | Judging fit, including when to say no |
| 3 | Numbered tour and setup screenshots | Finding your way around |
| 3 | Project, skill or memory sorter | Choosing the right place for an instruction |
| 4 | The opened envelope | Context, using text the app really sent |
| 4 | Six-step request walkthrough | Who decides and who acts |
| 4 | Four faults to diagnose | Using the model of how it works |

### Worth adding when you have a working model

- A real answer to the volunteer note, replacing the Lesson 4 placeholder picture.
- The same prompt answered by a large cloud model and a small local one, side by side, for Lesson 2.
- The approval prompt an outside agent shows before it acts, for Lesson 4.
- A 60-second screen recording of the setup in Lesson 3. This could also be your first video.

Use invented data in all of these, and hide keys and email addresses.

## Verification notes

### What was run

I ran the official web client from source: `thunderbird/thunderbolt` at commit `05c60e4`, version 0.1.182, as a local development build with no server and no account. I connected a small test endpoint in place of a model. It recorded each request and returned fixed text.

Observed directly: the empty state, the welcome screen, adding a connection and model, creating a project and a skill, the menus, local search, the request contents, one tool round trip, and the follow-up resending the full history.

| Request detail | Observed |
| --- | --- |
| Message length | 67 characters |
| System prompt sent with it | 13,756 characters, 2,167 words |
| Tools offered | 12 |
| Skill text sent up front | Description only |
| Skill text after the tool call | Full instructions |

These numbers belong to that build and setup. They’ll differ with other settings, models and versions.

### What was not run

No real AI model answered anything. The test endpoint was scripted to request the skill, so the exchange shows how Thunderbolt handles a tool call, not that a real model would choose to make one. The desktop and phone apps, Ollama, paid providers, MCP servers, outside agents, voice, syncing and accounts weren’t tested. Those statements come from the official documentation.

On the live app I opened only the welcome screen. I didn’t accept its terms for you, so the setup screens after it are described from the project’s documentation. The project’s own setting for skipping setup was used in the local build.

### Where the official sources disagree

| Topic | One source says | Others say | What the chapter does |
| --- | --- | --- | --- |
| Does an individual need a server? | [Introduction](https://www.thunderbolt.io/docs/): yes, for sign-in and web search | [Standalone mode](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/standalone-mode.md) and the app: no, bring your own provider | Follows the app |
| Is encryption of synced data optional? | [Introduction](https://www.thunderbolt.io/docs/): optional | [FAQ](https://www.thunderbolt.io/docs/faq/), security page and architecture notes: always on | Says synced copies are encrypted |
| Where are models added? | [Customize](https://www.thunderbolt.io/docs/customize/): provider and key in the Models page | The app: Connections first, then Models | Follows the app |

The first row is a good candidate for your first contribution: a small documentation fix.

### Recheck before republishing

- [ ] Setup screens and the waiting list
- [ ] Phone apps in the public stores
- [ ] The roadmap items named at the end of Lesson 4, listed for Q1 2027
- [ ] Sync still labelled a preview
- [ ] ChatGPT and Claude features and billing

## Sources

### Where each lesson’s claims come from

| Lesson | Main sources |
| --- | --- |
| 1 | [Homepage](https://www.thunderbolt.io/), [Introduction](https://www.thunderbolt.io/docs/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Download](https://www.thunderbolt.io/download/), and the April 2026 launch post in the source repository |
| 2 | [FAQ](https://www.thunderbolt.io/docs/faq/), [Chat](https://www.thunderbolt.io/docs/using/chat/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [Apps and sync](https://www.thunderbolt.io/docs/using/apps-and-sync/), [ChatGPT projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt), [Claude API billing](https://support.claude.com/en/articles/9876003-why-is-claude-api-usage-billed-separately-from-my-paid-claude-plan) |
| 3 | The running app, plus [Projects](https://www.thunderbolt.io/docs/using/projects/), [Skills](https://www.thunderbolt.io/docs/using/skills/), [Memory](https://www.thunderbolt.io/docs/using/memory/), [Search](https://www.thunderbolt.io/docs/using/search/) |
| 4 | Recorded requests, [Connections](https://www.thunderbolt.io/docs/using/connections/), [FAQ](https://www.thunderbolt.io/docs/faq/), [Roadmap](https://www.thunderbolt.io/roadmap/), and the repository’s architecture notes |

The documentation was read from the project’s repository, which is what the website publishes. For ChatGPT and Claude I relied on search extracts of the help pages, not the full pages.

### Skill repositories and what they changed

| Repository | Read | Used for |
| --- | --- | --- |
| [claude-education-skills](https://github.com/deepshukla/claude-education-skills) | Cognitive load, worked examples, dual coding, retrieval, self-explanation, lesson openings | Limiting new ideas, recall openers, the annotated request in Lesson 4 |
| [teaching-explainer](https://github.com/rlfordon/teaching-explainer) | Main skill and part of its pedagogy guide | Predict-then-reveal, feedback with retry, no decorative visuals |
| [claude-skills-for-educators](https://github.com/macfarlanem-cloud/claude-skills-for-educators) | Humanizing course design, accessible language | Voice, plain wording, starting from the learner |
| [alterlab-academic-skills](https://github.com/alterlab-ieu/alterlab-academic-skills) | Teaching design | Planning backwards from what you can do at the end |
| [harness-100](https://github.com/revfactory/harness-100) | Course builder: learning design, content writer | About three new ideas per lesson |
| [k12-teacher-skills](https://github.com/anthropics/k12-teacher-skills) | Check for understanding | Wrong answers built from real misconceptions. The rest is for school standards and wasn’t used |

Screenshots are from Thunderbolt’s open-source client (Mozilla Public License 2.0) unless the caption says otherwise. The Night School picture is Thunderbolt’s marketing image, so check that you’re happy to reuse it on a public site.
