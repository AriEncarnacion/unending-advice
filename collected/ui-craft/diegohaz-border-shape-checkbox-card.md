---
type: Collected Advice
title: "Diego Haz: Checkbox card corner cutout with CSS border-shape and polygon(round)"
description: Cut a card's corner cleanly around a circular checkbox using CSS border-shape and polygon(round), deriving every coordinate from --check and --gap in em units so the cutout scales automatically with text size.
resource: https://x.com/diegohaz/status/2130820943236730979
tags:
  - css
  - border-shape
  - polygon
  - checkbox
  - cards
  - responsive
status: stable
sources:
  - id: x-2130820943236730979
    resource: https://x.com/diegohaz/status/2130820943236730979
    title: Diego Haz (@diegohaz) on X (video)
    author: human:diegohaz
    x-ua-post-id: "2130820943236730979"
    x-ua-published-at: 2026-12-10T00:24:36.000Z
    x-ua-author-id: "56391956"
    x-ua-conversation-id: "2130820943236730979"
x-ua-id: diegohaz-border-shape-checkbox-card
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Diego Haz (@diegohaz)
  handle: diegohaz
  x_user_id: "56391956"
  actor: human:diegohaz
x-ua-posted-at: 2026-12-10T00:24:36.000Z
x-ua-posted-at-basis: x-2130820943236730979
x-ua-latest-source-at: 2026-12-10T00:24:36.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: Deriving the polygon(round) cutout purely from --check and --gap in em units eliminates hardcoded SVG masks or pixel offsets so the card border follows the checkbox cleanly at any font size, while border-shape renders a continuous stroked outline around the notch.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/diegohaz-border-shape-checkbox-card.png
  alt: Dithered blue ink drawing of a thick cardstock tile with a pink-highlighted circular notch cut out of its top-left corner holding a round brass seal, beside a drafting compass and corner punch.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2130820943236730979
    posted-at: 2026-12-10T00:24:36.000Z
    recorded-at: 2026-12-30
    author: human:diegohaz
    why: Deriving the polygon(round) cutout purely from --check and --gap in em units eliminates hardcoded SVG masks or pixel offsets so the card border follows the checkbox cleanly at any font size, while border-shape renders a continuous stroked outline around the notch.
---

# Diego Haz: Checkbox card corner cutout with CSS border-shape and polygon(round)

Sources:

- [Diego Haz (@diegohaz) on X](https://x.com/diegohaz/status/2130820943236730979) — Dec 10, 2026 (video walkthrough)

## Why it works

**One continuous stroked border, driven by `em` tokens.** Traditional CSS `clip-path` clips the border away, and SVG masks break when the checkbox scales with user font size. Using `border-shape: polygon(round var(--r), ...)` keeps a real CSS border hugging the concave corner cutout. Because `--r` and `--c` are calculated solely from `--check` (`1.5em`) and `--gap` (`0.25em`), resizing the text scales the notch proportionally with zero magic numbers.

**Why `sqrt(2)` simplifies the polygon.** In the video, Diego first derives a 3-vertex corner using `tan(15deg)`, then simplifies it to two diagonal vertices at `--c: calc(var(--r) * sqrt(2))` and `calc(var(--c) * 2)`: because `polygon(round var(--r))` clamps corner rounding to half the adjacent segment length, it produces a clean circular arc around the checkbox with fewer points.

## Technical Details / Code

```css
.card {
  --check: 1.5em;
  --gap: 0.25em;
  --r: calc(var(--check) / 2 + var(--gap));
  --c: calc(var(--r) * sqrt(2));
  border-shape: polygon(
    round var(--r),
    0 var(--c),
    var(--c) calc(var(--c) * 2),
    calc(var(--c) * 2) var(--c),
    var(--c) 0,
    100% 0,
    100% 100%,
    0 100%
  );
}
```

## Caveats / Gotchas

`border-shape` is cutting-edge CSS; as Diego noted in replies, ship it as progressive enhancement with a simpler standard rounded-card fallback for unsupported browsers.

## How to Apply

- **Code:** Gate `border-shape: polygon(round ...)` behind `@supports (border-shape: polygon(0 0))` and bind `--check` and `--gap` to `em` tokens so the cutout tracks typography.
- **Skills:** Prefer parametric CSS math (`sqrt(2)`, `em` tokens) over hardcoded pixel clip paths when building notched UI surfaces.
