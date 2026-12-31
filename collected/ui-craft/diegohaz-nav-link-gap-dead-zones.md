---
type: Collected Advice
title: "Diego Haz: Eliminate nav link CSS gap dead zones with ::before hit bridges"
description: CSS gap between nav links belongs to the list, causing hover flicker and missed clicks; bridge each gap with an absolute ::before on li + li > a, giving the whole gap to the next item to avoid edge cases.
resource: https://x.com/diegohaz/status/2129995311670051095
tags:
  - css
  - navigation
  - hit-area
  - gap
  - pseudo-elements
  - ux
status: stable
sources:
  - id: x-2129995311670051095
    resource: https://x.com/diegohaz/status/2129995311670051095
    title: Diego Haz (@diegohaz) on X (video)
    author: human:diegohaz
    x-ua-post-id: "2129995311670051095"
    x-ua-published-at: 2026-12-07T17:43:50.000Z
    x-ua-author-id: "56391956"
    x-ua-conversation-id: "2129995311670051095"
  - id: x-2130369762547073161
    resource: https://x.com/diegohaz/status/2130369762547073161
    title: Diego Haz (@diegohaz) — Why give the whole gap to the next item
    author: human:diegohaz
    x-ua-post-id: "2130369762547073161"
    x-ua-published-at: 2026-12-08T18:31:46.000Z
    x-ua-author-id: "56391956"
    x-ua-conversation-id: "2129995311670051095"
x-ua-id: diegohaz-nav-link-gap-dead-zones
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Diego Haz (@diegohaz)
  handle: diegohaz
  x_user_id: "56391956"
  actor: human:diegohaz
x-ua-posted-at: 2026-12-07T17:43:50.000Z
x-ua-posted-at-basis: x-2129995311670051095
x-ua-latest-source-at: 2026-12-08T18:31:46.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: CSS gap belongs to the parent list rather than any link, creating dead click pixels and hover blink; giving the full gap to the next item's ::before eliminates dead zones cleanly without the edge cases that break a 50/50 split.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/diegohaz-nav-link-gap-dead-zones.png
  alt: Dithered blue ink drawing of four stacked domino tiles with pink-highlighted thin bridge shims filling the narrow gaps between them.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2129995311670051095
    posted-at: 2026-12-07T17:43:50.000Z
    recorded-at: 2026-12-30
    author: human:diegohaz
    why: CSS gap belongs to the parent list rather than any link, creating dead click pixels and hover blink; giving the full gap to the next item's ::before eliminates dead zones cleanly without the edge cases that break a 50/50 split.
---

# Diego Haz: Eliminate nav link CSS gap dead zones with ::before hit bridges

Sources:

- [Diego Haz (@diegohaz) on X](https://x.com/diegohaz/status/2129995311670051095) — Dec 7, 2026 (53s video showing vertical and horizontal nav lists)
- [Follow-up on 50/50 split edge cases](https://x.com/diegohaz/status/2130369762547073161) — Dec 8, 2026

## Why it works

**`gap` creates dead space inside interactive lists.** When a vertical or horizontal nav list uses CSS `gap`, those pixels belong to the parent list, not to any `<a>`. In Diego's demo, a 5-item vertical menu with `4px` gaps has `16 of 216 px` of dead zones: hover flickers off as the pointer crosses between items, and a click landing in the gap does nothing.

**Why give the entire gap to the next item instead of splitting 50/50?** In replies, Diego noted he tested splitting the gap evenly between adjacent items across multiple scenarios with Claude, and the 50/50 split broke in edge cases. Giving the full `var(--gap)` to `li + li > a::before` was the only approach with zero edge cases. He also noted that if users misclick between items, the right fix is larger item padding/size—not leaving a dead gap.

## Technical Details / Code

**Vertical list (columns):**

```css
li > a {
  position: relative;
}

li + li > a::before {
  content: "";
  position: absolute;
  inset-inline: 0;
  inset-block-end: 100%;
  block-size: var(--gap);
}
```

**Horizontal list (rows):**

```css
li > a {
  position: relative;
}

li + li > a::before {
  content: "";
  position: absolute;
  inset-block: 0;
  inset-inline-end: 100%;
  inline-size: var(--gap);
}
```

Using logical properties (`inset-inline`, `inset-block-end`, `block-size`, `inline-size`) keeps the bridge working across writing modes and RTL layouts, bringing dead zones to `0 px`.

## How to Apply

- **Code:** Add the `li + li > a::before` bridge (backed by a shared `--gap` custom property) to sidebar menus, dropdown menus, and horizontal pill nav bars that use `gap`.
- **Skills:** Include this hit-bridge pattern in UI craft skills whenever building interactive nav or menu lists with `gap`.
