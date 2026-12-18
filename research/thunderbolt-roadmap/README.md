# Thunderbolt roadmap research

Workstream W12. Canonical source for the Learning Hub's Roadmap section. The root [ROADMAP.md](../../ROADMAP.md) is this project's own plan; this folder studies Thunderbolt's official roadmap.

- `roadmap.json`: official inventory, upstream assessment, phase status, evidence and capability map.
- `features/`: one research page for each item, using the same 17 headings.
- The other Markdown files are the narrative pages shown in the app.

## Update the official roadmap
1. Inspect the [official page](https://www.thunderbolt.io/roadmap/) and update `retrieved`.
2. Change titles or quarters in `roadmap.json`. Keep the `id` and `ref` values.
3. For a new item, add a feature entry with the next `RM` reference and create its Markdown page.
4. Run `npm test` and `npm run build` in `learning-app`. The build rejects missing headings, unknown references and unsupported status values.

## Evidence rules
**Available** means officially documented. **Upstream** means observed in the pinned source. **Planned** means on the official roadmap. **Not found** describes a limited search. Proposals are independent ideas. Start incomplete sections with `Needs investigation.`

Evidence starts as `internal`. `candidate` means suitable for owner consideration. Only the owner can approve `approved`. These labels only organise material. They do not restrict access, so never commit private details to this folder.
