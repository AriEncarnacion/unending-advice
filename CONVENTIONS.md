# Conventions

This repo stores two kinds of markdown entries in separate trees, with separate frontmatter schemas and separate generated indexes.

## Two kinds of entries

| Kind | Directory | `entry_kind` | What it is |
| --- | --- | --- | --- |
| Collected | [`collected/`](collected/) | `collected` | Saved notes from other authors' X posts, threads, articles, and research briefs |
| Personal perspective | [`my-perspectives/`](my-perspectives/) | `personal-perspective` | The owner's synthesized opinions, drafted from clusters of collected entries |

A collected entry records what a source said. A personal perspective records the owner's stance after reading those sources. Tools and the Page should load the two indexes independently.

## Collected frontmatter

Required fields:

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

Collected files live at `collected/<category>/<kebab-id>.md`. `category` must match that directory name.

## Personal perspective frontmatter

Required fields:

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

Optional fields: `category`, `tags`, `apply_to`.

Rules:

- `author` is always `Kawaruuu (me)`.
- `status` is `draft` or `adopted`. New assistant-proposed entries start as `draft`.
- `draws_from` lists collected entry ids, each with a short note.
- `positions` records each source's stance. `tensions` names disagreements or different directions.
- Personal files live directly under `my-perspectives/`.
- A draft body starts with a line saying it is a starting draft proposed by the assistant for the owner to edit.
- Do not invent facts beyond what the cited collected entries say.

## Indexes

`npm run index` rebuilds all of these:

| File | Role |
| --- | --- |
| `collected/index.json` | Machine catalog of collected entries |
| `collected/INDEX.md` | Human catalog of collected entries |
| `my-perspectives/index.json` | Machine catalog of personal perspectives |
| `my-perspectives/INDEX.md` | Human catalog of personal perspectives |
| `index.json` | Compatibility alias of `collected/index.json` |
| `INDEX.md` | Human hub pointing at both catalogs |

Search:

```bash
npm run search -- --q squircles
npm run search -- --kind collected --category ui-craft
npm run search -- --kind personal --q verification
npm run search -- --kind all --q skills --json
```

`--kind` defaults to `collected` so existing collected-only searches keep working.

## Automation and ownership

- Automation may add or update collected entries only from the same original author.
- Automation must never modify personal perspective entries except to add a new draft.
- Nothing is ever deleted except by the owner. Moving a file is allowed when the owner or a requested restructure keeps the content intact.
