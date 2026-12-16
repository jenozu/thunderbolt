# Implementation checklist and decision log

Baseline: 0123d4811f357e6b73975fc1df6bc05f391c69b8. Isolated branch feat/learning-hub. Educational progress untouched.

## Decisions
- LH-01: build-time Markdown source and additive session manifest; no duplicated lesson prose.
- LH-02: static browser app with dependency-free Node.js build/server; npm registry unavailable during implementation. Next.js, TypeScript and Tailwind deferred; Markdown supports documented subset rather than full GFM.
- LH-03: local state schema 1, no database or AI API; draft/submitted/reviewed statuses are manual.
- LH-04: custom SVG figures as conceptual learning illustrations, not official architecture or verified product research.
- LH-05: retain loopback-only local option. Dedicated Vercel project created with All Deployments Vercel Authentication; verified setting before deployment. Production and automatic Git previews READY. No paid add-ons or plan changes.
- LH-06: app-specific checks do not modify the owner's education checklist.
- LH-07: visual overhaul on `feat/learning-hub-design` (see DESIGN.md). Self-hosted Geist/Geist Mono (OFL) under `src/fonts`; generated diagram plates; markup/CSS only, same state schema, tests unchanged.
- LH-08: rendered-review refinement on `feat/learning-hub-design` (DESIGN.md, "Refinement pass"). Markup/CSS and diagram generator only; storage key, schema, IDs, content and CSP unchanged; existing tests unchanged; added `tests/design_checks.py` and `tests/screenshots.py`.

## Implementation status
- [x] Repository discovery and isolated branch
- [x] Content pipeline and stable identifiers
- [x] Dashboard, library, reader, notes, exercise, backlog and settings source
- [x] Initial SVG assets and upcoming module metadata
- [x] Local persistence, backup/import, export and explicit destructive confirmation source
- [x] Unit tests and CI workflow source
- [x] Verify hosted checks and production build (60cdd44, run 49905421991)
- [x] Chromium and WebKit acceptance tests at 390/768/1440px and screenshot generation (run 49905421991); physical iPhone and independent manual screenshot review not verified
- [ ] Full GFM, arbitrary Mermaid, interactive exercise checklists and multiple choice
- [x] Verify Vercel production domain, branch alias and known deployment URLs, including all 12 initial paths (60 requests, run 49905799931); all redirected to https://vercel.com/sso-api without curriculum markers
- [ ] Owner review and merge; draft PR #1. Production remains at the tested application commit; future main pushes should redeploy after merge.

## Evidence and handoff
- Production: https://thunderbolt-learning-hub.vercel.app/ (Vercel account sign-in required). Tested app commit 60cdd445cb449f8a3222bd9cde072f717dcedc1f.
- [Hosted quality and browser checks](https://github.com/jenozu/thunderbolt/actions/runs/49905421991): passed, including Chromium/WebKit at all three widths. [Private screenshots](https://github.com/jenozu/thunderbolt/actions/runs/49905421991/artifacts/17049971156) (expire Dec 19, 2026).
- [Anonymous protection workflow](https://github.com/jenozu/thunderbolt/actions/runs/49905799931): passed on bfae7b1, 60/60 requests to five known hosts, all redirecting to Vercel SSO; no curriculum markers in response bodies. New deployment URLs inherit project-wide protection; recheck unique aliases and newly added paths when needed.
- Vercel Git integration observed automatic previews after subsequent branch pushes. Main deployment of future lesson edits remains contingent on merging the application PR.
- Earlier CI failure: Ubuntu 26.04 unsupported by pinned browser installer; pinned 24.04 and reran successfully. Initial privacy probe rejected a 302; revised to require exact HTTPS Vercel login destination and reject private curriculum markers.
- Limitations: supported Markdown subset, no general Mermaid engine, no interactive checklist or multiple-choice exercises, no static TypeScript check, browser-local data only, no verified actual iPhone or authenticated remote-browser session. No claim of formal WCAG compliance. Existing learning materials and educational progress unchanged.
