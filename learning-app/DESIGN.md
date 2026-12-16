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

Components: buttons (`primary`, `ghost`, `danger`), inputs/select/file, search field, `.pill[data-state]` status chips, `.status-dot`, progress meters, `.panel`, `.callout(.is-info/.is-danger)`, navigation (`.nav-item`, `.subnav`, `.tabbar`), `.module-table`, `.timeline`, `.pager`, `.rail`, `.status-track`.

## Constraints honoured
- CSP unchanged: no inline styles or scripts (width utilities `.w0…w100` instead of style attributes), fonts served from the same origin.
- No new runtime dependencies, services, analytics or APIs.
- Existing automated tests unchanged and passing.
