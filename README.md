# unending-advice

A structured personal knowledge repository of saved research and UI/agent engineering techniques. Entries are written so humans can browse them and coding agents can search, filter, and apply them to code, plugins, skills, hooks, and plan files.

## Category map

| Directory | What lives here |
| --- | --- |
| [`ui-craft/`](ui-craft/) | CSS techniques, visual details, and interaction recipes |
| [`design-systems/`](design-systems/) | Tokens, surfaces, and agent-native design-system compliance |
| [`hooks-and-skills/`](hooks-and-skills/) | Composable agent skills, prompt hygiene, and disposable tools |
| [`agent-evals/`](agent-evals/) | Production eval patterns and harness infrastructure |
| [`legal-tech/`](legal-tech/) | Verification, citation grounding, and long-horizon legal agents |

Browse [`INDEX.md`](INDEX.md) for a human catalog, or [`index.json`](index.json) for the machine catalog.

## Frontmatter schema

Every entry is a markdown file with YAML frontmatter. Required fields:

```yaml
---
id: unique-kebab-slug
title: "Clear descriptive title"
category: ui-craft | design-systems | hooks-and-skills | agent-evals | legal-tech
tags: [tag-one, tag-two]
author: "@handle or Org Name"
source_url: "https://..."
date_saved: "2026-12-25"
summary: "One-to-two sentence takeaway."
apply_to: [code, skills, hooks, plan-files]
---
```

Rules:

- `id` is unique across the repo and uses kebab-case.
- `category` must match the directory the file lives in.
- `apply_to` values are drawn from `code`, `skills`, `hooks`, and `plan-files`.
- `date_saved` is `YYYY-MM-DD`.
- `source_url` is the primary source. Extra URLs belong in the body.

Each entry body uses four sections:

1. **Core Takeaway**
2. **Technical Details / Code**
3. **Caveats / Gotchas**
4. **How to Apply**

## CLI

Zero-dependency Node ESM. From the repo root:

```bash
npm run index
# or
node scripts/kb.mjs build
```

`build` scans every category markdown file, parses and validates frontmatter, then writes `index.json` and `INDEX.md`.

Search:

```bash
npm run search -- --category ui-craft
npm run search -- --tag css
npm run search -- --author diegohaz
npm run search -- --q squircles
npm run search -- --category design-systems --q surface --json
node scripts/kb.mjs search --tag evals --json
```

Flags:

| Flag | Meaning |
| --- | --- |
| `--category <cat>` | Exact category match |
| `--tag <tag>` | Exact tag match, case-insensitive |
| `--author <handle>` | Substring match against the author field (`@` optional) |
| `--q <query>` | All query terms must appear in title, summary, tags, author, or body |
| `--json` | Machine-readable results for agents |

## Add a new item

1. Pick the category directory that matches the technique.
2. Create `<category>/<kebab-id>.md` with valid frontmatter and the four body sections.
3. Put exact snippets in **Technical Details / Code**. Put application guidance in **How to Apply**.
4. Run `npm run index` and fix any validation errors.
5. Commit the new file together with regenerated `index.json` and `INDEX.md`.

## Apply entries to code, plugins, skills, and plan files

1. Search first: `node scripts/kb.mjs search --q "<task>" --json`.
2. Open the matching entries and read **How to Apply**.
3. For UI work, copy exact CSS or component rules into the target code, then check the caveats (browser support, concentric radii, reduced motion).
4. For agent infra, lift the pattern into a skill, hook, or `AGENTS.md` router rather than pasting a whole essay into context.
5. For architecture work, copy the relevant constraints into the plan file: surface roles, eval graders, citation checks, or hook loop limits.
6. After applying a technique, keep the source URL next to the change so later agents can re-check the original.

Coding agents should start with [`AGENTS.md`](AGENTS.md).
