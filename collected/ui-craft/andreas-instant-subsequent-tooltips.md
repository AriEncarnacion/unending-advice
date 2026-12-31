---
type: Collected Advice
title: "Andreas: Wait on the first tooltip, then show subsequent tooltips at 0ms"
description: Delay the initial tooltip (~500ms) so accidental cursor passes don't flash noise, then apply transition-duration 0ms via [data-instant] while a tooltip group is active so tooltips keep up instantaneously as the pointer scans a toolbar.
resource: https://x.com/andreaskruszaki/status/2131340466368983234
tags:
  - css
  - tooltips
  - micro-interactions
  - ux
  - toolbars
status: stable
sources:
  - id: x-2131340466368983234
    resource: https://x.com/andreaskruszaki/status/2131340466368983234
    title: Andreas (@andreaskruszaki) on X (video)
    author: human:andreaskruszaki
    x-ua-post-id: "2131340466368983234"
    x-ua-published-at: 2026-12-11T10:49:00.000Z
    x-ua-author-id: "1188153437562855426"
    x-ua-conversation-id: "2131340466368983234"
x-ua-id: andreas-instant-subsequent-tooltips
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Andreas (@andreaskruszaki)
  handle: andreaskruszaki
  x_user_id: "1188153437562855426"
  actor: human:andreaskruszaki
x-ua-posted-at: 2026-12-11T10:49:00.000Z
x-ua-posted-at-basis: x-2131340466368983234
x-ua-latest-source-at: 2026-12-11T10:49:00.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: A fixed 500ms delay on every tooltip makes scanning a toolbar feel sluggish, while 0ms on the first tooltip causes distracting flicker on accidental passes; waiting once and switching to 0ms for subsequent hovers matches the user's intent to explore the toolbar.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/andreas-instant-subsequent-tooltips.png
  alt: Dithered blue ink drawing of five typewriter keys with a brass hourglass over the first key and four pink-highlighted popped-up paper flags aligned instantaneously above the remaining keys.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2131340466368983234
    posted-at: 2026-12-11T10:49:00.000Z
    recorded-at: 2026-12-30
    author: human:andreaskruszaki
    why: A fixed 500ms delay on every tooltip makes scanning a toolbar feel sluggish, while 0ms on the first tooltip causes distracting flicker on accidental passes; waiting once and switching to 0ms for subsequent hovers matches the user's intent to explore the toolbar.
---

# Andreas: Wait on the first tooltip, then show subsequent tooltips at 0ms

Sources:

- [Andreas (@andreaskruszaki) on X](https://x.com/andreaskruszaki/status/2131340466368983234) — Dec 11, 2026 (side-by-side toolbar comparison video)

## Why it works

**Match delay to user intent.** The initial ~500ms delay exists to ignore casual cursor passes across a toolbar. Once a user has paused long enough to open the first tooltip, they are actively inspecting the toolbar—forcing them to wait another 500ms (or watch a fade animation) on every adjacent icon makes the UI lag behind the cursor. Switching subsequent tooltips in the same group to `transition-duration: 0ms` (via `[data-instant]`, as exposed by Base UI / Radix tooltip providers) makes scanning feel immediate.

As Andreas noted in replies, avoid flashy morphing between tooltips—it can be over the top and hurt accessibility compared to crisp instant swaps.

## Technical Details / Code

```css
.tooltip {
  transition: opacity 150ms ease, transform 150ms ease;
}

.tooltip[data-instant] {
  transition-duration: 0ms;
}
```

## How to Apply

- **Code:** Wrap toolbar icons in a shared tooltip provider/group (e.g., Base UI `Tooltip.Provider` or Radix `TooltipProvider` with `skipDelayDuration`) and style `[data-instant] { transition-duration: 0ms; }`.
- **Skills:** Require grouped warm-up / instant-switch behavior for any icon toolbar tooltips in design-system components.
