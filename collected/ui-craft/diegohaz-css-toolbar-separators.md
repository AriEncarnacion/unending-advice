---
type: Collected Advice
title: Pure CSS toolbar separators with flex gap rules
description: "Pure CSS flexbox toolbar dividers using column-rule, row-rule, and
  flex-wrap: balance with zero trailing separators on wrap."
resource: https://x.com/diegohaz/status/2131118228088975810
tags:
  - css
  - flexbox
  - toolbar
  - column-rule
  - row-rule
  - wrap
status: stable
sources:
  - id: x-2131118228088975810
    resource: https://x.com/diegohaz/status/2131118228088975810
    title: "@diegohaz on X"
    author: human:diegohaz
    x-ua-post-id: "2131118228088975810"
    x-ua-published-at: 2026-12-10T20:05:54.000Z
    x-ua-author-id: "56391956"
    x-ua-conversation-id: "2131118228088975810"
x-ua-id: diegohaz-css-toolbar-separators
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: "@diegohaz"
  handle: diegohaz
  x_user_id: "56391956"
  actor: human:diegohaz
x-ua-posted-at: 2026-12-10T20:05:54.000Z
x-ua-posted-at-basis: x-2131118228088975810
x-ua-latest-source-at: 2026-12-10T20:05:54.000Z
x-ua-saved-at: 2026-12-25
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: "Pure CSS flexbox toolbar dividers using column-rule, row-rule, and
    flex-wrap: balance with zero trailing separators on wrap."
  section: Core Takeaway
x-ua-thumbnail:
  resource: /assets/thumbnails/diegohaz-css-toolbar-separators.png
  alt: Dithered toolbar of blue controls divided by a pink vertical separator and
    blue rules.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2131118228088975810
    posted-at: 2026-12-10T20:05:54.000Z
    recorded-at: 2026-12-25
    author: human:diegohaz
    why: "Pure CSS flexbox toolbar dividers using column-rule, row-rule, and
      flex-wrap: balance with zero trailing separators on wrap."
---

# Pure CSS toolbar separators with flex gap rules

Source: [Diego Haz on X, Dec 10, 2026](https://x.com/diegohaz/status/2131118228088975810)

## Core Takeaway

`column-rule` and `row-rule` now paint in flexbox gaps. Separators appear only between items on the same line, so wrapping never leaves a dangling rule at the end of a row. `flex-wrap: balance` evens the rows.

## Technical Details / Code

```css
.toolbar {
  display: flex;
  flex-wrap: balance;
  gap: 0.5rem 1rem;
  column-rule: 1px solid #fff5;
  column-rule-inset: 0.5rem;
  row-rule: 1px dashed #fff3;
}
```

- `column-rule` only paints between items on the same row.
- `row-rule` appears automatically when wrapping.
- `column-rule-inset` trims the rule so it does not run the full gap height.
- `flex-wrap: balance` evens out rows (`3 + 1 → 2 + 2`).

Diego’s demo used a formatting toolbar of button groups. After wrap, the rules stayed only between groups: “No rule at a line end.”

## Caveats / Gotchas

Chrome and Edge only for now. Provide a fallback for other browsers: either omit the rules or keep a simple `border-inline` on groups, accepting that wrap behavior will be less clean. `gap` must be large enough to fit the rule. `flex-wrap: balance` is newer than basic wrapping; unsupported engines should still wrap with `wrap`.

## How to Apply

- **Code:** Replace per-item `border-right` separators on toolbars, button groups, and filter bars with this flex rule recipe. Group related controls so each flex item is a cluster, not every icon.
- **Skills:** A layout skill should prefer gap rules over pseudo-element dividers, and should mention the Chrome/Edge support caveat plus a wrap fallback.
