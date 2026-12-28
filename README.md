# unending-advice

A structured personal knowledge repository with two catalogs kept apart at the data level.

- [`collected/`](collected/) holds saved entries from other authors' X posts, threads, articles, and research briefs.
- [`my-perspectives/`](my-perspectives/) holds the owner's own synthesized opinions.

Humans can browse either catalog. Coding agents can search, filter, and apply collected techniques to code, plugins, skills, hooks, and plan files. Full schema and ownership rules live in [`CONVENTIONS.md`](CONVENTIONS.md).

## Catalogs

| Area | What lives here | Machine index | Human index |
| --- | --- | --- | --- |
| [`collected/`](collected/) | Other authors' saved entries | [`collected/index.json`](collected/index.json) | [`collected/INDEX.md`](collected/INDEX.md) |
| [`my-perspectives/`](my-perspectives/) | Owner's personal perspectives | [`my-perspectives/index.json`](my-perspectives/index.json) | [`my-perspectives/INDEX.md`](my-perspectives/INDEX.md) |

Root [`index.json`](index.json) is a compatibility alias of the collected catalog. Root [`INDEX.md`](INDEX.md) is a hub that points at both catalogs.

## Collected category map

| Directory | What lives here |
| --- | --- |
| [`collected/ui-craft/`](collected/ui-craft/) | CSS techniques, visual details, and interaction recipes |
| [`collected/design-systems/`](collected/design-systems/) | Tokens, surfaces, and agent-native design-system compliance |
| [`collected/hooks-and-skills/`](collected/hooks-and-skills/) | Composable agent skills, prompt hygiene, and disposable tools |
| [`collected/agent-evals/`](collected/agent-evals/) | Production eval patterns and harness infrastructure |
| [`collected/legal-tech/`](collected/legal-tech/) | Verification, citation grounding, and long-horizon legal agents |

## Collected frontmatter schema

Every collected entry is a markdown file with YAML frontmatter. Required fields:

```yaml
---
entry_kind: collected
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
- `category` must match the directory the file lives in under `collected/`.
- `apply_to` values are drawn from `code`, `skills`, `hooks`, and `plan-files`.
- `date_saved` is `YYYY-MM-DD`.
- `source_url` is the primary source. Extra URLs belong in the body.

Each collected entry body uses four sections:

1. **Core Takeaway**
2. **Technical Details / Code**
3. **Caveats / Gotchas**
4. **How to Apply**

## Personal perspective frontmatter schema

```yaml
---
entry_kind: personal-perspective
id: unique-kebab-slug
title: "Clear descriptive title"
author: "Kawaruuu (me)"
status: draft | adopted
draws_from:
  - id: collected-entry-id
    note: "What this collected entry contributes"
positions:
  - source: collected-entry-id
    stance: "Faithful statement of that source's position"
tensions:
  - "Named tension between sources"
date_created: "2026-12-28"
updated: "2026-12-28"
summary: "One-to-two sentence takeaway."
---
```

Optional fields: `category`, `tags`, `apply_to`. See [`CONVENTIONS.md`](CONVENTIONS.md).

## CLI

Zero-dependency Node ESM. From the repo root:

```bash
npm run index
# or
node scripts/kb.mjs build
```

`build` scans collected and personal markdown files, parses and validates frontmatter, then writes both catalogs plus the compatibility aliases.

Search:

```bash
npm run search -- --category ui-craft
npm run search -- --tag css
npm run search -- --author diegohaz
npm run search -- --q squircles
npm run search -- --category design-systems --q surface --json
npm run search -- --kind personal --q verification --json
npm run search -- --kind all --q skills --json
node scripts/kb.mjs search --tag evals --json
```

Flags:

| Flag | Meaning |
| --- | --- |
| `--kind <kind>` | `collected` (default), `personal`, or `all` |
| `--category <cat>` | Exact category match |
| `--tag <tag>` | Exact tag match, case-insensitive |
| `--author <handle>` | Substring match against the author field (`@` optional) |
| `--q <query>` | All query terms must appear in title, summary, tags, author, or body |
| `--json` | Machine-readable results for agents |

## Add a new collected item

1. Pick the category directory under `collected/` that matches the technique.
2. Create `collected/<category>/<kebab-id>.md` with valid frontmatter and the four body sections.
3. Put exact snippets in **Technical Details / Code**. Put application guidance in **How to Apply**.
4. Run `npm run index` and fix any validation errors.
5. Commit the new file together with the regenerated indexes.

## Automation and ownership

- Automation may add or update collected entries only from the same original author.
- Automation must never modify personal perspective entries except to add a new draft.
- Nothing is ever deleted except by the owner.

## Apply collected entries to code, plugins, skills, and plan files

1. Search first: `node scripts/kb.mjs search --q "<task>" --json`.
2. Open the matching collected entries and read **How to Apply**.
3. For UI work, copy exact CSS or component rules into the target code, then check the caveats (browser support, concentric radii, reduced motion).
4. For agent infra, lift the pattern into a skill, hook, or `AGENTS.md` router rather than pasting a whole essay into context.
5. For architecture work, copy the relevant constraints into the plan file: surface roles, eval graders, citation checks, or hook loop limits.
6. After applying a technique, keep the source URL next to the change so later agents can re-check the original.

Coding agents should start with [`AGENTS.md`](AGENTS.md).
