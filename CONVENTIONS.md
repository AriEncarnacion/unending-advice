# Conventions

This repo stores two OKF v0.3 bundles in separate trees, with separate frontmatter, indexes, logs, history, and assets.

Spec pin: Open Knowledge Format v0.3 (`open-knowledge-format/open-knowledge-format` at `dfef2d1`).

## Two kinds of entries

| Kind | Bundle | `type` | What it is |
| --- | --- | --- | --- |
| Collected | [`collected/`](collected/) | `Collected Advice` | Saved notes from other authors' X posts, threads, articles, and research briefs |
| Personal perspective | [`my-perspectives/`](my-perspectives/) | `Personal Perspective` | The owner's synthesized opinions, drafted from clusters of collected entries |

A collected entry records what a source said. A personal perspective records the owner's stance after reading those sources. Tools load the two indexes independently. Collected metadata must not reference personal perspectives. Personal metadata cites collected entries with stable ids and absolute GitHub URLs.

## Collected frontmatter

Required OKF field: `type`. Local required extensions:

```yaml
---
type: Collected Advice
title: "Clear descriptive title"
description: "One-to-two sentence takeaway."
resource: "https://..."
tags: [tag-one, tag-two]
status: stable
sources:
  - id: x-123
    resource: "https://x.com/handle/status/123"
    x-ua-post-id: "123"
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

Collected files live at `collected/<category>/<kebab-id>.md`. `x-ua-category` must match that directory name. `x-ua-posted-at` is the original author post date, never the saved date. Quote numeric post ids.

## Personal perspective frontmatter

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

Rules:

- Author display is always `Kawaruuu (me)`.
- New assistant-proposed entries start as `draft`. An adopted stance uses `status: stable` and `x-ua-adoption: adopted`.
- `x-ua-draws-from` lists collected entry ids, each with a short note.
- Personal files live directly under `my-perspectives/`.
- A draft body starts with a line saying it is a starting draft proposed by the assistant for the owner to edit.
- Do not invent facts beyond what the cited collected entries say.

## Indexes

`npm run index` rebuilds generated catalogs. It writes a file only when the content changes.

| File | Role |
| --- | --- |
| `collected/index.json` | Slim machine catalog of collected entries |
| `collected/index.md` | Bundle-root OKF index |
| `collected/<category>/index.md` | Category listing grouped by original post month |
| `collected/facets/*.json` | Author and tag retrieval indexes |
| `collected/timeline.md` | Collected entries oldest first by `x-ua-posted-at` |
| `my-perspectives/index.json` | Slim machine catalog of personal perspectives |
| `my-perspectives/index.md` | Bundle-root OKF index |
| `my-perspectives/timeline.md` | Personal perspectives oldest first by creation date |
| `index.json` | Compatibility alias of `collected/index.json` |
| `INDEX.md` | Human hub pointing at both catalogs |

Search:

```bash
npm run search -- --q squircles
npm run search -- --kind collected --category ui-craft
npm run search -- --kind personal --q verification
npm run search -- --kind all --q skills --json
node scripts/kb.mjs get fin-rewrite-test-suite --json
node scripts/kb.mjs timeline --author emilkowalski
```

`--kind` defaults to `collected` so existing collected-only searches keep working.

## Versions and history

- Keep the canonical entry at the same path.
- Before changing collected content, save the previous file as `collected/history/<id>/v<N>.md` with `type: Advice Revision`, `status: deprecated`, and `superseded_by`.
- Preserve existing revision text. Order revision metadata by original post date.
- `log.md` records when the repo changed. The timeline records when the author posted.

## Automation and ownership

- Automation may add or update collected entries only from the same original author.
- Automation must never modify personal perspective entries except to add a new draft.
- Nothing is ever deleted except by the owner. Moving a file is allowed when the owner or a requested restructure keeps the content intact.
- `collected/authors.json` remains daily-sync cursor state. `collected/processing.json` records processed source outcomes.
