# Agent router

This repo is a personal knowledge base with two OKF v0.3 bundles kept apart at the data level.

- `collected/` — saved entries from other authors' X posts, threads, and articles
- `my-perspectives/` — the owner's own synthesized opinions

Query the collected catalog before writing UI, design-system, skill, hook, or eval code. Read personal perspectives only when the task asks for the owner's stance.

When authors disagree, return both approaches. Do not pick a single winner.

## Query first

1. Search collected entries: `node scripts/kb.mjs search --q "<topic>" --json`
2. Narrow with `--category`, `--tag`, `--author`, `--from`, `--to`, `--post`, or `--source` when the task is scoped.
3. Open a selected entry with `node scripts/kb.mjs get <id> --json`, or open the matching markdown file.
4. To search personal perspectives, add `--kind personal`. To search both catalogs, add `--kind all`. Results stay labeled by kind.
5. For collected entries, apply **How to Apply** to code, skills, hooks, or plan files.
6. Prefer exact snippets from a collected entry over reconstructed approximations.
7. Machine catalogs: `collected/index.json` and `my-perspectives/index.json`. Human catalogs: `collected/index.md` and `my-perspectives/index.md`. Rebuild with `npm run index` after edits.
8. Root `index.json` is a compatibility alias of `collected/index.json`. Root `INDEX.md` is a hub that points at both catalogs.
9. Historical snapshots live under `history/` and stay out of default search. Pass `--history` or `--include-superseded` to include them.

## Collected categories

These directories live under `collected/`:

- `ui-craft/` — CSS techniques and visual details
- `design-systems/` — tokens, surfaces, agent-native DS compliance
- `hooks-and-skills/` — composable agent skills and prompt hygiene
- `agent-evals/` — production eval and harness infrastructure
- `legal-tech/` — verification, citation grounding, long-horizon legal agents

## Adding a collected entry

1. Create `collected/<category>/<kebab-id>.md` with OKF frontmatter: `type: Collected Advice` plus the `x-ua-*` fields in `CONVENTIONS.md`.
2. Keep the existing body style and lead with why.
3. Run `npm run index`. Commit the entry plus regenerated collected indexes and the compatibility alias.
4. Keep `x-ua-id` unique, `x-ua-category` equal to the directory name, and `x-ua-apply-to` values in `code`, `skills`, `hooks`, `plan-files`.
5. Record the original author post date in `x-ua-posted-at`. Do not use the saved date.

## Adding a personal perspective

1. Create `my-perspectives/<kebab-id>.md` with `type: Personal Perspective` and the personal fields in `CONVENTIONS.md`.
2. Set `x-ua-author.display: Kawaruuu (me)` and `status: draft` unless the owner has adopted it.
3. Link every source through `x-ua-draws-from` collected entry ids. Do not invent facts beyond those collected entries.
4. Run `node scripts/kb.mjs build --kind personal`.

## Automation and ownership

- Automation may add or update collected entries only from the same original author.
- Automation must never modify personal perspective entries except to add a new draft.
- Nothing is ever deleted except by the owner.
- Always exclude Thariq posts `2136965333894443166` and `2137326363421872508`.

See [`CONVENTIONS.md`](CONVENTIONS.md) for the two schemas, index paths, and the full ownership rules.
