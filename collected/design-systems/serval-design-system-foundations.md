---
type: Collected Advice
title: Serval design system foundations for coding agents
description: Collapse design tokens into a 4-role deterministic surface engine
  (page, inset, card, float) plus a /become-designer agent skill to stop
  coding-agent drift.
resource: https://www.serval.com/blog/design-system-foundations
tags:
  - design-systems
  - tokens
  - surfaces
  - oklch
  - agents
  - skills
status: stable
sources:
  - id: serval-article
    resource: https://www.serval.com/blog/design-system-foundations
    title: Serval design system foundations
    author: human:semantic_mess
    x-ua-author-name: Pablo Gupta
    x-ua-published-at: 2026-12-23
  - id: x-2135834032713904452
    resource: https://x.com/semantic_mess/status/2135834032713904452
    title: Pablo Gupta (@semantic_mess, Serval) on X
    author: human:semantic_mess
    x-ua-post-id: "2135834032713904452"
    x-ua-published-at: 2026-12-23T20:24:49.000Z
    x-ua-author-id: "1382077800291586055"
    x-ua-conversation-id: "2135834032713904452"
x-ua-id: serval-design-system-foundations
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: Pablo Gupta (@semantic_mess, Serval)
  handle: semantic_mess
  x_user_id: "1382077800291586055"
  actor: human:semantic_mess
x-ua-posted-at: 2026-12-23
x-ua-posted-at-basis: serval-article
x-ua-latest-source-at: 2026-12-23T20:24:49.000Z
x-ua-saved-at: 2026-12-25
x-ua-apply-to:
  - code
  - skills
  - hooks
  - plan-files
x-ua-why:
  summary: Collapse design tokens into a 4-role deterministic surface engine
    (page, inset, card, float) plus a /become-designer agent skill to stop
    coding-agent drift.
  section: Core Takeaway
x-ua-thumbnail:
  resource: /assets/thumbnails/serval-design-system-foundations.png
  alt: Dithered stacked platforms in blue with a pink top slab, showing layered
    surfaces.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: serval-article
    posted-at: 2026-12-23
    recorded-at: 2026-12-25
    author: human:semantic_mess
    why: Collapse design tokens into a 4-role deterministic surface engine (page,
      inset, card, float) plus a /become-designer agent skill to stop
      coding-agent drift.
---

# Serval design system foundations for coding agents

Sources: [Serval blog, Dec 23, 2026](https://www.serval.com/blog/design-system-foundations) · [X thread](https://x.com/semantic_mess/status/2135834032713904452)

## Core Takeaway

Agents drifted because the codebase offered several valid ways to solve the same UI problem. Collapse tokens into four surface roles and four deterministic rules, then force the agent to pick a component and surface role before it writes fill, edge, or shadow.

## Technical Details / Code

Why agents drifted: mixing Tailwind, Catalyst, shadcn/ui, and custom tokens gave agents multiple valid patterns, so they imitated whichever legacy file they landed on.

Four surface roles:

- `page` — base canvas
- `inset` — recessed areas
- `card` — content above the page
- `float` — menus and popovers

Four deterministic rules:

1. **OKLCH lightness steps for borders.** In dark mode, split the lightness gap between page and float into two equal steps: `step = (float lightness − page lightness) / 2`. A border starts two steps above its own surface, then contrast is checked. Light mode uses a fixed step and darkens the line against the lighter fill.
2. **Contrast solver.** Aim for 7:1 primary text and 4.5:1 secondary, tertiary, and muted text, checked across all four fills. If a color cannot meet the target on every fill, keep the highest minimum contrast and revisit the palette.
3. **RGB ink-blending for hover/press.** Mix a single ink into the surface at 0% rest, 20% hover, and 24% press: `state = (ink × opacity) + (surface × (1 − opacity))`. Use this instead of ad-hoc grays.
4. **Five-layer elevation.** `next offset = previous / 2`, `blur = 2 × offset`. A modal’s broadest layer can sit 40px down with 80px blur; the next sits 20px down with 40px blur.

`/become-designer` forces the agent to pick component + surface role first so the system supplies fill, edge, and shadow. It calls out legacy traps, such as adding a border to a card whose elevation already draws the edge, and requires checking rest and hover in both light and dark mode.

Theme Lab is the disposable preview surface: change a fill or shadow strength and inspect token values next to a live preview.

## Caveats / Gotchas

The same gray can be a card fill in one file and a hover wash in another. Those need different tokens. Elevation that already draws an edge plus an extra border draws the edge twice. Contrast that passes on `page` can fail on `inset` or `float`. Material (flat vs frost) is a separate axis from role.

## How to Apply

- **Code:** Replace overlapping gray/border/shadow tokens with `page` / `inset` / `card` / `float`. Compute borders, text, washes, and shadows from the four rules.
- **Skills:** Add a `/become-designer` skill that requires component + role first, bans double edges, and checks rest/hover in light and dark.
- **Hooks:** After UI edits, flag raw hex, extra card borders, and ad-hoc hover grays.
- **Plan files:** Specify the four roles and four rules as the theming contract before any component work.
