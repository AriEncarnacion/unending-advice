---
type: Collected Advice
title: Pure CSS squircles with compensated border-radius
description: "Pure CSS squircles using corner-shape: superellipse() with
  mathematically compensated border-radius so corners do not appear visually
  shrunk."
resource: https://x.com/diegohaz/status/2136072237145104403
tags:
  - css
  - squircles
  - corner-shape
  - superellipse
  - border-radius
status: stable
sources:
  - id: x-2136072237145104403
    resource: https://x.com/diegohaz/status/2136072237145104403
    title: "@diegohaz on X"
    author: human:diegohaz
    x-ua-post-id: "2136072237145104403"
    x-ua-published-at: 2026-12-24T12:11:22.000Z
    x-ua-author-id: "56391956"
    x-ua-conversation-id: "2136072237145104403"
x-ua-id: diegohaz-pure-css-squircles
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: "@diegohaz"
  handle: diegohaz
  x_user_id: "56391956"
  actor: human:diegohaz
x-ua-posted-at: 2026-12-24T12:11:22.000Z
x-ua-posted-at-basis: x-2136072237145104403
x-ua-latest-source-at: 2026-12-24T12:11:22.000Z
x-ua-saved-at: 2026-12-25
x-ua-apply-to:
  - code
  - skills
  - plan-files
x-ua-why:
  summary: "Pure CSS squircles using corner-shape: superellipse() with
    mathematically compensated border-radius so corners do not appear visually
    shrunk."
  section: Core Takeaway
x-ua-thumbnail:
  resource: /assets/thumbnails/diegohaz-pure-css-squircles.png
  alt: Dithered blue ink drawing of a rounded square corner measured by a pink
    compass.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2136072237145104403
    posted-at: 2026-12-24T12:11:22.000Z
    recorded-at: 2026-12-25
    author: human:diegohaz
    why: "Pure CSS squircles using corner-shape: superellipse() with mathematically
      compensated border-radius so corners do not appear visually shrunk."
---

# Pure CSS squircles with compensated border-radius

Source: [Diego Haz on X, Dec 24, 2026](https://x.com/diegohaz/status/2136072237145104403)

## Core Takeaway

`corner-shape: squircle` changes the curve inside the existing `border-radius` box, so the corner cuts less far inward and looks smaller. Scale `border-radius` up by the ratio of round-corner cut depth to squircle cut depth, and wrap the enhancement in `@supports`.

## Technical Details / Code

Plain `corner-shape: squircle` only cuts 9.5px inward on a 60px radius, versus 17.6px for a round corner. That makes the corners look shrunk. A round corner cuts about 29% of the radius; a squircle cuts about 16%. Compensating by that ratio restores the original visual cut: `60px × 1.84 ≈ 110px`, and both shapes then cut 17.6px.

`superellipse(2)` is the squircle. `--n: pow(2, var(--k))` turns the superellipse exponent into the `n` in `xⁿ + yⁿ = 1`.

```css
.card {
  --r: 60px;
  border-radius: var(--r);
  @supports (corner-shape: squircle) {
    --k: 2;
    --n: pow(2, var(--k));
    corner-shape: superellipse(var(--k));
    border-radius: calc(var(--r) * (1 - pow(0.5, 1 / 2)) / (1 - pow(0.5, 1 / var(--n))));
  }
}
```

Unsupported browsers keep the original round `border-radius`. Diego’s demo marked support as Chrome and Edge 139, plus Safari 27.3.

## Caveats / Gotchas

Diego noted in the thread that he is not shipping this in Ariakit because concentric border radii do not align cleanly with squircles. Nested squircles need a separate concentric-radius recipe; do not assume the usual `outer radius − padding` math still holds.

Treat `corner-shape` as progressive enhancement. The unenhanced `border-radius` must still look acceptable on its own.

## How to Apply

- **Code:** Add the compensated `@supports` block to cards, buttons, and media frames that already use a generous radius. Keep `--r` as the radius you would have written for round corners.
- **Skills:** In a UI skill, tell the agent to compensate radius whenever it sets `corner-shape: squircle` or `superellipse()`, and to skip squircles on nested concentric corners unless a dedicated recipe exists.
- **Plan files:** Note browser support and the Ariakit concentric-radius caveat before adopting squircles as a system default.
