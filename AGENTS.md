# Agent router

This repo is a personal knowledge base with two catalogs kept apart at the data level.

- `collected/` — saved entries from other authors' X posts, threads, and articles
- `my-perspectives/` — the owner's own synthesized opinions

Query the collected catalog before writing UI, design-system, skill, hook, or eval code. Read personal perspectives only when the task asks for the owner's stance.

## Query first

1. Search collected entries: `node scripts/kb.mjs search --q "<topic>" --json`
2. Narrow with `--category`, `--tag`, or `--author` when the task is scoped.
3. To search personal perspectives, add `--kind personal`. To search both catalogs, add `--kind all`.
4. Open the matching markdown files. For collected entries, apply **How to Apply** to code, skills, hooks, or plan files.
5. Prefer exact snippets from a collected entry over reconstructed approximations.
6. Machine catalogs: `collected/index.json` and `my-perspectives/index.json`. Human catalogs: `collected/INDEX.md` and `my-perspectives/INDEX.md`. Rebuild with `npm run index` after edits.
7. Root `index.json` is a compatibility alias of `collected/index.json`. Root `INDEX.md` is a hub that points at both catalogs.

## Collected categories

These directories live under `collected/`:

- `ui-craft/` — CSS techniques and visual details
- `design-systems/` — tokens, surfaces, agent-native DS compliance
- `hooks-and-skills/` — composable agent skills and prompt hygiene
- `agent-evals/` — production eval and harness infrastructure
- `legal-tech/` — verification, citation grounding, long-horizon legal agents

## Adding a collected entry

1. Create `collected/<category>/<kebab-id>.md` with the required YAML frontmatter in `README.md` and `CONVENTIONS.md`.
2. Set `entry_kind: collected`.
3. Body sections: Core Takeaway, Technical Details / Code, Caveats / Gotchas, How to Apply.
4. Run `npm run index`. Commit the entry plus regenerated collected, personal, and compatibility indexes.
5. Keep `id` unique, `category` equal to the directory name, and `apply_to` values in `code`, `skills`, `hooks`, `plan-files`.

## Adding a personal perspective

1. Create `my-perspectives/<kebab-id>.md` with the personal frontmatter schema in `CONVENTIONS.md`.
2. Set `entry_kind: personal-perspective`, `author: Kawaruuu (me)`, and `status: draft` unless the owner has adopted it.
3. Link every source through `draws_from` collected entry ids. Do not invent facts beyond those collected entries.
4. Run `npm run index`.

## Automation and ownership

- Automation may add or update collected entries only from the same original author.
- Automation must never modify personal perspective entries except to add a new draft.
- Nothing is ever deleted except by the owner.

See [`CONVENTIONS.md`](CONVENTIONS.md) for the two schemas, index paths, and the full ownership rules.
