# Implementation checklist and decision log

Baseline: 0123d4811f357e6b73975fc1df6bc05f391c69b8. Isolated branch feat/learning-hub. Educational progress untouched.

## Decisions
- LH-01: build-time Markdown source and additive session manifest; no duplicated lesson prose.
- LH-02: static browser app with dependency-free Node.js build/server; npm registry unavailable during implementation. Next.js, TypeScript and Tailwind deferred; Markdown supports documented subset rather than full GFM.
- LH-03: local state schema 1, no database or AI API; draft/submitted/reviewed statuses are manual.
- LH-04: custom SVG figures as conceptual learning illustrations, not official architecture or verified product research.
- LH-05: loopback-only local deployment. No Vercel deployment until all-route protection is verified; no paid services.
- LH-06: app-specific checks do not modify the owner's education checklist.

## Implementation status
- [x] Repository discovery and isolated branch
- [x] Content pipeline and stable identifiers
- [x] Dashboard, library, reader, notes, exercise, backlog and settings source
- [x] Initial SVG assets and upcoming module metadata
- [x] Local persistence, backup/import, export and explicit destructive confirmation source
- [x] Unit tests and CI workflow source
- [ ] Verify hosted checks and production build
- [ ] Verify browser UX at 390px/tablet/desktop and screenshots
- [ ] Full GFM, arbitrary Mermaid, interactive exercise checklists and multiple choice
- [ ] Verify all-route access control and secure remote deployment
- [ ] Owner review and merge
