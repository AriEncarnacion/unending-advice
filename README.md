# unending-advice

A structured personal knowledge repository with two OKF v0.3 bundles kept apart at the data level.

- [`collected/`](collected/) holds saved entries from other authors' X posts, threads, articles, and research briefs.
- [`my-perspectives/`](my-perspectives/) holds the owner's own synthesized opinions.

Humans can browse either catalog. Coding agents can search, filter, and apply collected techniques to code, plugins, skills, hooks, and plan files. Full schema and ownership rules live in [`CONVENTIONS.md`](CONVENTIONS.md). Remote agents can start from [`llms.txt`](llms.txt).

## Catalogs

| Area | What lives here | Machine index | Human index |
| --- | --- | --- | --- |
| [`collected/`](collected/) | Other authors' saved entries | [`collected/index.json`](collected/index.json) | [`collected/index.md`](collected/index.md) |
| [`my-perspectives/`](my-perspectives/) | Owner's personal perspectives | [`my-perspectives/index.json`](my-perspectives/index.json) | [`my-perspectives/index.md`](my-perspectives/index.md) |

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

Every collected entry is an OKF concept with YAML frontmatter. Required local fields:

```yaml
---
type: Collected Advice
title: "Clear descriptive title"
description: "One-to-two sentence takeaway."
resource: "https://..."
tags: [tag-one, tag-two]
status: stable
x-ua-id: unique-kebab-slug
x-ua-entry-kind: collected
x-ua-category: ui-craft | design-systems | hooks-and-skills | agent-evals | legal-tech
x-ua-author:
  display: "@handle or Org Name"
x-ua-posted-at: "2026-12-22T12:15:51.000Z"
x-ua-saved-at: "2026-12-25"
x-ua-apply-to: [code, skills, hooks, plan-files]
---
```

Rules:

- `x-ua-id` is unique across the repo and uses kebab-case.
- `x-ua-category` must match the directory the file lives in under `collected/`.
- `x-ua-apply-to` values are drawn from `code`, `skills`, `hooks`, and `plan-files`.
- `x-ua-posted-at` is the original author post date. `x-ua-saved-at` is when the repo saved it.
- `resource` is the primary source. Extra URLs belong in `sources` and in the body.

Each collected entry body uses four sections:

1. **Core Takeaway**
2. **Technical Details / Code**
3. **Caveats / Gotchas**
4. **How to Apply**

## Personal perspective frontmatter schema

```yaml
---
type: Personal Perspective
title: "Clear descriptive title"
description: "One-to-two sentence takeaway."
status: draft | stable
x-ua-id: unique-kebab-slug
x-ua-entry-kind: personal-perspective
x-ua-author:
  display: "Kawaruuu (me)"
x-ua-draws-from:
  - id: collected-entry-id
    note: "What this collected entry contributes"
x-ua-positions:
  - source: collected-entry-id
    stance: "Faithful statement of that source's position"
x-ua-tensions:
  - "Named tension between sources"
x-ua-created-at: "2026-12-28"
x-ua-updated-at: "2026-12-28"
---
```

Optional fields: `x-ua-category`, `tags`, `x-ua-apply-to`. See [`CONVENTIONS.md`](CONVENTIONS.md).

## CLI

Node ESM with a YAML parser. From the repo root:

```bash
npm install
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
node scripts/kb.mjs get fin-rewrite-test-suite --json
node scripts/kb.mjs timeline --author diegohaz
node scripts/kb.mjs validate
```

Flags:

| Flag | Meaning |
| --- | --- |
| `--kind <kind>` | `collected` (default), `personal`, or `all` |
| `--category <cat>` | Exact category match |
| `--tag <tag>` | Exact tag match, case-insensitive |
| `--author <handle>` | Substring match against the author field (`@` optional) |
| `--q <query>` | All query terms must appear in title, summary, tags, author, Why, or body |
| `--from` / `--to` | Inclusive `YYYY-MM-DD` range on original post date or creation date |
| `--json` | Machine-readable results for agents |

## Add a new collected item

1. Pick the category directory under `collected/` that matches the technique.
2. Create `collected/<category>/<kebab-id>.md` with valid OKF frontmatter and the four body sections.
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
