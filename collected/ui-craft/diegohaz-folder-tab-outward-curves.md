---
type: Collected Advice
title: "Diego Haz: Folder-style tab outward curves with radial-gradient subtraction"
description: Build crisp outward concave corners on active folder tabs using ::before and ::after radial-gradient cutouts with subpixel anti-aliasing stops, plus a :has() rule so the first tab drops its left curve cleanly.
resource: https://x.com/diegohaz/status/2129685221671113043
tags:
  - css
  - tabs
  - radial-gradient
  - pseudo-elements
  - has-selector
  - anti-aliasing
status: stable
sources:
  - id: x-2129685221671113043
    resource: https://x.com/diegohaz/status/2129685221671113043
    title: Diego Haz (@diegohaz) on X (video)
    author: human:diegohaz
    x-ua-post-id: "2129685221671113043"
    x-ua-published-at: 2026-12-06T21:11:39.000Z
    x-ua-author-id: "56391956"
    x-ua-conversation-id: "2129685221671113043"
  - id: x-2129685223948374105
    resource: https://x.com/diegohaz/status/2129685223948374105
    title: Diego Haz (@diegohaz) — CodePen link & :has() note
    author: human:diegohaz
    x-ua-post-id: "2129685223948374105"
    x-ua-published-at: 2026-12-06T21:11:39.000Z
    x-ua-author-id: "56391956"
    x-ua-conversation-id: "2129685221671113043"
  - id: codepen-diegohaz-vempkzv
    resource: https://codepen.io/diegohaz/pen/vEmPKzv
    title: Folder-style tabs live CSS demo on CodePen
    author: human:diegohaz
    x-ua-published-at: 2026-12-06
x-ua-id: diegohaz-folder-tab-outward-curves
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Diego Haz (@diegohaz)
  handle: diegohaz
  x_user_id: "56391956"
  actor: human:diegohaz
x-ua-posted-at: 2026-12-06T21:11:39.000Z
x-ua-posted-at-basis: x-2129685221671113043
x-ua-latest-source-at: 2026-12-06T21:11:39.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: Subtracting a radial-gradient circle from a var(--r) square draws both the concave fill and a 1px border stroke in one pseudo-element, while 0.4px subpixel stop feathering eliminates jagged diagonal pixels and :has() prevents the first tab's left curve from jutting past the panel edge.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/diegohaz-folder-tab-outward-curves.png
  alt: Dithered blue ink drawing of a manila file folder tab in profile with pink-highlighted drafting compasses and circular rings resting at its two concave bottom corners.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2129685221671113043
    posted-at: 2026-12-06T21:11:39.000Z
    recorded-at: 2026-12-30
    author: human:diegohaz
    why: Subtracting a radial-gradient circle from a var(--r) square draws both the concave fill and a 1px border stroke in one pseudo-element, while 0.4px subpixel stop feathering eliminates jagged diagonal pixels and :has() prevents the first tab's left curve from jutting past the panel edge.
---

# Diego Haz: Folder-style tab outward curves with radial-gradient subtraction

Sources:

- [Diego Haz (@diegohaz) on X](https://x.com/diegohaz/status/2129685221671113043) — Dec 6, 2026 (72s visual breakdown video)
- [Live CodePen demo](https://codepen.io/diegohaz/pen/vEmPKzv) via [follow-up post](https://x.com/diegohaz/status/2129685223948374105)

## Why it works

**Boolean subtraction in pure CSS.** An outward concave curve at the base of a folder tab is just a `var(--r) × var(--r)` square with a circle of radius `var(--r)` subtracted from its top-outer corner. Expressing that with `radial-gradient(circle at var(--x) 0, ...)` lets `::before` (`--x: 0%`, `right: 100%`) and `::after` (`--x: 100%`, `left: 100%`) share one rule and draw both the `--surface` fill and the 1px `--edge` stroke without extra DOM nodes or SVGs.

**Subpixel feathering fixes gradient jaggies.** As shown at 1200% zoom in Diego's video, a hard stop at `var(--r)` produces stair-stepped pixels along the curve. Spreading the transparent-to-border and border-to-surface transitions across `0.4px` (`-1.2px` → `-0.8px` and `-0.2px` → `+0.2px`) anti-aliases the 1px stroke cleanly.

**First-tab edge case.** When the first tab is selected, its left `::before` curve would protrude outside the left edge of the tabpanel. Using `:has(:first-child[aria-selected="true"])` flattens the panel's top-left corner and removes `::before` automatically with no JavaScript.

## Technical Details / Code

```css
[aria-selected="true"] {
  &::before,
  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    width: var(--r);
    height: var(--r);
    background: radial-gradient(
      circle at var(--x) 0,
      transparent calc(var(--r) - 1.2px),
      var(--edge) calc(var(--r) - 0.8px) calc(var(--r) - 0.2px),
      var(--surface) calc(var(--r) + 0.2px)
    );
  }

  &::before {
    right: 100%;
    --x: 0%;
  }

  &::after {
    left: 100%;
    --x: 100%;
  }
}

.tabs:has(:first-child[aria-selected="true"]) {
  [role="tabpanel"] {
    border-top-left-radius: 0;
  }

  [aria-selected="true"]::before {
    content: none;
  }
}
```

## How to Apply

- **Code:** Use the `radial-gradient` pseudo-element snippet whenever implementing browser- or folder-style attached tabs; keep `--r`, `--edge`, and `--surface` bound to your design tokens.
- **Skills:** Remind UI agents to include the `0.4px` anti-aliasing stops on curved CSS gradients and the `:has(:first-child[aria-selected="true"])` guard on attached tab bars.
