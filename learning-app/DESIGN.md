# Thunderbolt — Research Workspace: design system

Branch `feat/learning-hub-design`. Visual layer only: content pipeline, identifiers, local-storage schema (`thunderbolt-learning-v1`, schema 1), progress, exercises, notes, import/export and access protection are unchanged.

## Rationale
- **Tool, not template.** The hub is a place for focused study, so the reference points are developer tools (precision, restraint, mono metadata) rather than SaaS dashboards. Cards were replaced with tables, timelines, rails and ruled sections wherever the information has a natural order.
- **Dark-first, light-equal.** Graphite/midnight surfaces with electric amber as the single action colour; a warm-paper light theme uses the same token names so every component is themed by tokens alone.
- **Two voices of type.** Geist (self-hosted, OFL) for reading and UI; Geist Mono for identifiers, lesson numbers (`1.2`, `E01`), metadata and section labels. This gives the "technical workspace" feel without decorative effects.
- **Reading first.** The lesson reader is a 68ch column with a 2px reading meter under the top bar, numbered sections (`§ 01`), numbered figures, ruled tables, a callout style for blockquotes, a desktop outline rail (≥1240px) and large prev/next targets.
- **Honest data.** The dashboard shows only real state: current lesson, per-module progress segments, counts, recent activity built from completion timestamps and note edits, and the latest notes.
- **Phone-native.** ≤820px swaps the sidebar for a bottom tab bar (Overview, Library, Practice, Notes, Settings) with safe-area insets; the full curriculum tree is in a drawer with a scrim. Touch targets are ≥44px and reading width/size are tuned for 390px.
- **Diagrams as plates.** All SVG figures are regenerated from `assets/diagrams/source/generate.py` with one grid, connector, colour and label system. Text and relationships are unchanged; every plate is labelled "Conceptual · not official". Plates are dark in both themes (like code blocks) because SVG loaded via `<img>` cannot read page theme tokens.

## Tokens (src/styles.css `:root`)
| Group | Tokens |
|---|---|
| Colour | `--bg --bg-sunk --surface --surface-2 --surface-3 --line --line-strong --grid-line --text --text-2 --muted --faint` |
| Accent / semantic | `--accent --accent-strong --accent-ink --accent-soft --accent-wash --cyan --violet --blue --green --red` (+ `-soft`) |
| Diagram semantics | amber = workspace · blue = models/inference · violet = agents · green = tools/integrations · cyan = optional gateway · slate = client |
| Type | `--font-sans --font-mono --fs-micro … --fs-3xl --measure` |
| Spacing | `--s1 … --s16` (4px base) |
| Radius / borders | `--r-xs --r-sm --r-md --r-pill`; 1px lines throughout |
| Focus | `--focus` 2px ring; inputs add a 3px soft halo |
| Motion | `--ease --t-fast --t-med`; disabled under `prefers-reduced-motion` |
| Layout | `--header-h --sidebar-w --tabbar-h --touch` |

Components: buttons (`primary`, `ghost`, `danger`, `danger quiet` for destructive actions that should not compete), inputs/select/file, search field, `.pill[data-state]` status chips, `.status-dot`, progress meters, `.panel`, `.callout(.is-info/.is-danger)`, navigation (`.nav-item`, `.subnav`, `.tabbar`), `.module-table`, `.timeline`, `.pager`, `.rail`, `.status-track`, `.review-panel`, `.session-foot`, `.drawer-head`.

## Refinement pass (after rendered review)
Reviewed every view in Chromium and WebKit at 390/768/1440px in both themes (`tests/screenshots.py before|after`, output in git-ignored `test-artifacts/`), then:
- **Dashboard balance.** Recent activity moved under the module map so the two columns end together; the right column holds state (progress, notes). On phones the continue card shows only lesson numbers for non-current steps so the current title is never truncated.
- **Library density.** Upcoming modules collapse to single rows with one shared footnote instead of repeating "not published" five times.
- **Reader meta.** One lesson identifier (amber mono `LESSON 1.1`) instead of two; ordered-list numerals no longer hang outside the column on phones.
- **Exercises.** Each question is numbered once (mono `01`; the label keeps "Question 1" for screen readers). Review controls sit in a single cyan-ruled `.review-panel` with their explanation.
- **Notes.** Delete is a quiet destructive action pushed to the far edge; 700–1080px uses a two-column form/list split so saved notes are not pushed below the fold.
- **Article ideas.** The document title renders as a mono label, backlog items get an uppercase "Backlog item" kicker, and prose is held to 72ch.
- **Settings.** Theme options read System / Light / Dark (stored values unchanged).
- **Mobile shell.** The drawer has a sticky header with a 44px close button that returns focus to the menu button; the menu button is 44px; header and content respect left/right safe-area insets in landscape.
- **Diagram plates.** `<img>`-loaded SVGs cannot use the page's web fonts, so the generator now lists native faces for every platform (SF / Segoe / Roboto, SF Mono / Cascadia / Consolas / DejaVu) instead of falling back to Courier. The narrow mobile plate now carries the full "Conceptual · not official" label. Output is written with LF line endings on every OS.
- **Checks.** `tests/design_checks.py` (run in CI after `tests/browser.py`) asserts no horizontal scroll on every view, theme backgrounds, visible 2px keyboard focus, zero-duration transitions under reduced motion, ≥44px touch targets on phones (tab bar, menu, drawer links, controls), drawer close/focus return, and conceptual labels on every diagram.

## Constraints honoured
- CSP unchanged: no inline styles or scripts (width utilities `.w0…w100` instead of style attributes), fonts served from the same origin.
- No new runtime dependencies, services, analytics or APIs.
- Existing automated tests unchanged and passing.

## Roadmap section
Violet marks product research: section tabs, feature references and the next-assignment panel. Amber remains the action colour, and green/cyan show status alongside text. Feature pages use a sticky outline above 1000px and a single column below it. Dashed sections need investigation. The phone tab bar has seven items; the section tabs scroll horizontally and bring the current tab into view.
