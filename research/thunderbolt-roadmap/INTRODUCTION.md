# Thunderbolt roadmap research

> Independent research. Thunderbolt has not commissioned, reviewed or endorsed it.

## What this is
Thunderbolt publishes a [roadmap](https://www.thunderbolt.io/roadmap/) of planned features. This section studies each one: the problem it solves, what already exists in the open-source code, and what would need to be designed and tested.

## The main idea
Creating an agent, choosing where it works, running it in the background, reviewing its commands and tracking its cost all describe the same event: **an agent run**. A shared record could show which agent ran, where, with which permissions, what it cost and what needs a person.

The [architecture proposal](ARCHITECTURE.md) explains this idea and where it could fail.

## Suggested research order
1. **Automatic command review.** Upstream already has a point where external agents ask for permission.
2. **Create your own agents.** Many of the parts exist; a definition that combines them was not found.
3. **Choose where your agent works.** Several execution options exist separately.
4. **Token and cost tracking.** Managed usage is already recorded on the server.
5. **Background agents.** Unattended work depends on the first four.

This order reflects research dependencies. It is not Thunderbolt's delivery schedule.

## How to read the research
- **Available:** described in official documentation.
- **Upstream:** observed in a pinned version of the source.
- **Planned:** listed on the official roadmap.
- **Not found:** absent from the searches performed, which may have missed something.
- **Proposed:** an independent idea.
- **Unverified:** still needs checking.

Thunderbolt was not built or run for this stage. Every feature follows the same eight phases, described in the [methodology](METHODOLOGY.md).
