# Agent router

This repo is a personal knowledge base of saved research and UI/agent engineering techniques. Query it before writing UI, design-system, skill, hook, or eval code.

## Query first

1. Search the catalog: `node scripts/kb.mjs search --q "<topic>" --json`
2. Narrow with `--category`, `--tag`, or `--author` when the task is scoped.
3. Open the matching markdown files. Apply **How to Apply** to code, skills, hooks, or plan files.
4. Prefer exact snippets from the entry over reconstructed approximations.
5. `index.json` is the machine catalog. `INDEX.md` is the human catalog. Rebuild both with `npm run index` after edits.

## Categories

- `ui-craft/` — CSS techniques and visual details
- `design-systems/` — tokens, surfaces, agent-native DS compliance
- `hooks-and-skills/` — composable agent skills and prompt hygiene
- `agent-evals/` — production eval and harness infrastructure
- `legal-tech/` — verification, citation grounding, long-horizon legal agents

## Adding an entry

1. Create `<category>/<kebab-id>.md` with the required YAML frontmatter in `README.md`.
2. Body sections: Core Takeaway, Technical Details / Code, Caveats / Gotchas, How to Apply.
3. Run `npm run index`. Commit the entry plus regenerated `index.json` and `INDEX.md`.
4. Keep `id` unique, `category` equal to the directory name, and `apply_to` values in `code`, `skills`, `hooks`, `plan-files`.
