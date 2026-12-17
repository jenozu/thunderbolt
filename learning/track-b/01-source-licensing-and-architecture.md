# Module 01 — Source, licensing and architecture

## Lesson 11.1 — Read an open-source project responsibly
### Objectives and prerequisites
Optional Track B. 70 minutes for this module. Complete the foundation modules first; do not postpone D01–D05. Distinguish source availability, license obligations, build reproducibility and contribution etiquette.
The upstream [Thunderbolt repository](https://github.com/thunderbird/thunderbolt) documents the Mozilla Public License 2.0. The license is generally file-level copyleft: distributing modified covered files can create source-availability obligations, while separate files may have different terms. Inspect the actual license and dependencies before distributing anything; this is a general educational summary, not legal advice. A private learning fork is not authorization to use a trademark, reveal credentials or access proprietary services.
A fork is your copy; an upstream remote points to the original source. A commit identifies a versioned snapshot. Before implementation, obtain the owner-approved isolated checkout, record exact upstream commit, inspect license, README, contribution conventions, lockfiles, build commands, config templates and security policy. Do not modify the original project or upload secrets. Do not assume access to existing ChatGPT or Claude histories.
### Source investigation
Read the upstream README and architecture map, then the development quick-start linked there. Map directories by responsibility rather than guessing from names. Record file paths, relevant symbols, commit and findings in a private architecture notebook. For a later build, use the exact documented prerequisites and check free resource availability. Do not run random installation commands or deploy anything merely for this lesson.

## Lesson 11.2 — Understand documented application boundaries
The [upstream architecture map](https://github.com/thunderbird/thunderbolt/blob/main/docs/internals/architecture/README.md) describes one React/Vite frontend with Tauri shells for desktop and mobile, local SQLite data, and a Bun/Elysia backend with PostgreSQL and PowerSync synchronization. The documentation describes several model routes, including direct device requests, managed inference and backend proxying, depending on platform and settings. These are upstream documentation observations as of 2026-12-16, not a verified build of a pinned revision.
![Documented architectural layers, simplified](../../assets/diagrams/upstream-boundaries.svg)
The plate is a selective interpretation of the architecture map, not official artwork. Identify the UI, local data, backend, sync and external execution boundaries. Authentication, network routing and storage must be examined separately.
### Practical reading
Frontend renders controls and manages interaction; backend exposes server operations and access rules; the data layer stores and queries state. A desktop shell provides native capabilities that may not exist in a browser. Read the upstream chat runtime, data access layer and frontend structure links. Find where a chat route enters the UI, where the send operation starts, and where message records are written. Record paths and actual symbols after checkout; none are invented here.
### Uncertainty
The introduction describes backend sign-in requirements while the architecture map describes standalone mode. The privacy pages and architecture map also use different encryption-default wording. Resolve these by build, platform and settings before recommending a particular mode. Do not infer exact functionality from a moving main branch.

## Exercise 01 — Apply and explain
1. Explain why open-source code does not make model inference or all integrations free.
2. Draw the documented frontend, local state, backend, sync and model boundaries; cite the upstream architecture map.
3. Identify the files and exact revision you would inspect before planning a feature.
4. Record the license and build prerequisites without actually deploying or modifying the upstream project.
