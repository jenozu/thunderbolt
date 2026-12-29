# Instructor agent: content authoring

> **Writing, changing or reviewing a lesson?** Start with [AGENTS.md](../AGENTS.md). It lists the educational standards to read first. They are provisional until the owner approves them. This file covers the file format only. The objectives and takeaways headings in the example below show syntax, not a recommended lesson shape.

GitHub learning Markdown is the single source of truth. Do not write lesson prose into application code. Do not mark the owner's lessons or exercises complete.

## New session / module
Create learning/session-02/session.json, a README for humans, and authored module Markdown. session.json example:

    {
      "id": "session-02",
      "title": "Hands-on testing",
      "phase": "Phase 1 — Product discovery",
      "description": "Instructor-authored description",
      "order": 2,
      "minutes": 120,
      "modules": [
        {"id":"module-01","title":"Setup","order":1,"minutes":20,"status":"upcoming"}
      ]
    }

Each session ID equals its directory name; IDs and order numbers must be unique within the scope. Available modules require a relative Markdown file name (e.g. 01-setup.md); draft/upcoming modules do not expose content. Change status to available only after the lesson is authored. Add module metadata to the existing session manifest; do not renumber IDs. Session files are discovered on build.

## Module file template
    # Module 01 — Setup
    ## Lesson 2.1 — Instructor-authored title
    ### Learning objectives
    - Instructor-authored objective
    ### Key takeaways
    Instructor-authored text.
    ## Exercise 01 — Reflection
    1. Instructor-authored question?
    2. Second instructor-authored question?
    ## Optional discussion notes
    Optional, non-required discussion.

Lesson IDs derive from the numeric heading (lesson-2.1), exercise IDs from exercise number, prefixed by session/module IDs. Keep these unchanged after publication. Question numeric IDs are stable; append new numbers without reusing existing ones. Use third-level headings for sections. Numbered exercise lines are open-ended questions. The exercise form saves answers independently from lesson completion. Multiple choice is not yet implemented.

## Diagrams
Add an editable SVG to assets/diagrams with a descriptive title/desc, semantic colours, readable text and conceptual/verified status. Use standard Markdown image syntax with relative path, alt text, and a following caption paragraph; only local assets under assets are allowed. Alternatively add a module manifest mapping "diagrams":{"lesson-2.1":["your-figure.svg"]}. A Mermaid code block in a mapped section is replaced by the custom SVG at build time; unmapped Mermaid fails validation rather than exposing code. For accessibility, prefer descriptive Markdown alt text and include a plain-language explanation. Do not introduce external diagrams or unsupported product claims. The initial five learning-only figures are conceptual, not portfolio deliverables or evidence.

## Publish
Run cd learning-app && npm ci && npm test && npm run build. Commit Markdown, manifest, and assets together. CI validates changes. Secure deployments, once configured, rebuild automatically on Git changes. Until then, pull and rebuild locally. Personal data remains in local storage across content rebuilds on the same browser origin.
