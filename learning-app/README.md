# Thunderbolt Learning Hub

Independent personal learning app, separate from the portfolio. Version 0.1.0.

## Run locally
From a private clone of the repository, install Node.js 22 or newer. In the repository root:

    cd learning-app
    npm ci
    npm run build
    npm start

Open http://127.0.0.1:3000. The server binds only to loopback; it does not publish the site to the LAN or internet. Stop with Ctrl+C. Rebuild after a git pull. npm run dev builds then serves; it is not a watch server.

## Architecture and decisions
The build reads learning/session-*/session.json and Markdown from the checked-out repository. It validates metadata and links, converts supported Markdown to escaped HTML, copies referenced assets, and generates dist/content.js. The client uses hash routes and versioned browser storage. No API keys, database, analytics, or external scripts. Zero runtime dependencies: the preferred Next.js/TypeScript/Tailwind stack was not used because registry access was unavailable during implementation; this is a deliberate lightweight fallback, not a full CommonMark/GFM implementation. It supports headings, paragraphs, simple lists, task-list display, tables, links, images, blockquotes, fenced code, emphasis, strikethrough, autolinks. Nested or complex Markdown needs additional parser work. Mermaid requires an accompanying SVG mapping; no arbitrary Mermaid engine is bundled.

## Storage
Key thunderbolt-learning-v1, schema version 1: theme, completion timestamps keyed by stable lesson ID, positions, last lesson, answers keyed by exercise and question IDs, note objects with stable IDs, category, scope and timestamps. Imports validate all fields before replacement and require confirmation. Version 0 migration supplies defaults. Corrupt stored data is not overwritten automatically; use Settings to download the unreadable original then import or reset. Browser storage is not synchronized, encrypted by this app, or guaranteed permanent. Export backups regularly. Markdown export is available for individual/all notes and exercise responses. Subjective exercise review is manual.

## Tests
npm run lint checks syntax, npm test runs Node unit/content tests, npm run validate builds and validates content, npm run build produces the static application. CI runs these plus npm audit and loopback HTTP smoke checks. CI also installs a pinned Python Playwright test tool and runs Chromium/WebKit acceptance checks at 390, 768 and 1440 pixels. Screenshots are retained in private CI artifacts for three days. To run locally, install Python Playwright 1.56.0 and its Chromium/WebKit browsers, start npm start, then run python tests/browser.py. Browser QA and hosted CI must be independently verified; no implied pass.

## Security / deployment gate
The dedicated Vercel project thunderbolt-learning-hub was created with All Deployments Vercel Authentication enabled and that setting was read back before deploying. The first deployment at commit 60cdd44 reached READY. Anonymous route checks subsequently passed on 60 requests across five known hosts (production, branch aliases and two deployment URLs): all 302 to https://vercel.com/sso-api with no curriculum markers. Open https://thunderbolt-learning-hub.vercel.app/ and sign in with the authorized Vercel account. The local server remains the alternative. Standard deployment protection does not cover production domains. Vercel announced free All Deployments Vercel Authentication on September 9, 2026 (https://vercel.com/changelog/protect-production-deployments-for-free-on-every-plan). Verify the actual project setting and unauthenticated responses before private content is deployed. Verify with unauthenticated requests to each domain and content route; a login redirect or 401/403 is required, not a 200 page containing private material. Use Vercel Authentication if it covers every domain at no cost, otherwise keep loopback-only. Do not add a public static export or rely on noindex. The server adds noindex and restrictive CSP as defense in depth, not authentication. Never configure public hosting of dist without access protection. After access protection is established, configure Git integration from repo root, build command cd learning-app && npm ci && npm run build, output learning-app/dist, and verify every update. Relevant content changes trigger CI. Automatic Git preview deployments were observed after later branch pushes. Main production updates depend on merging the draft PR; subsequent lesson changes should rebuild automatically. The repository's vercel.json defines build and security response headers. A separate privacy workflow checks unauthenticated access to known deployment aliases and assets without printing response bodies.

See [content authoring](CONTENT_AUTHORING.md) and [implementation status](IMPLEMENTATION.md).

## Troubleshooting
If the build fails, read the exact missing reference or invalid metadata error and correct the source; never bypass validation. If local storage is unavailable, export if possible and use a normal browser profile. If port 3000 is occupied, set PORT to another local port; this creates a different storage origin.

## Ideas Lab
Open `#ideas` from the sidebar (on phones, open navigation). The build parses the canonical `docs/PRODUCT_IDEAS.md` idea table and optional `## Ixx — Title` detail sections. Search and category filtering are read-only, and each idea has a stable `#ideas/Ixx` route. Ideas do not count toward learning progress. Update the repository register rather than maintaining a second database. Details without a dedicated section link to the workspace specification. The app remains private and requires the existing deployment protection.

## Content Studio
The private editorial workspace is documented in [Content Studio authoring and implementation guide](CONTENT_STUDIO.md). It uses separate versioned browser storage and backup; no AI service or public publication workflow is connected.

## Roadmap
`#roadmap` presents the [Thunderbolt roadmap research](../research/thunderbolt-roadmap/README.md). `roadmap.mjs` validates and renders that folder during the build; `src/roadmap.js` is a read-only view. It writes nothing to browser storage, so learning and Studio backups are unaffected. To update official items or research, follow the folder's README. Visibility labels organise content inside this protected app; they are not access control.
