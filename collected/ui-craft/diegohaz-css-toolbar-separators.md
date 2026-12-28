---
entry_kind: collected
id: diegohaz-css-toolbar-separators
title: "Pure CSS toolbar separators with flex gap rules"
category: ui-craft
tags: [css, flexbox, toolbar, column-rule, row-rule, wrap]
author: "@diegohaz"
source_url: "https://x.com/diegohaz/status/2131118228088975810"
date_saved: "2026-12-25"
summary: "Pure CSS flexbox toolbar dividers using column-rule, row-rule, and flex-wrap: balance with zero trailing separators on wrap."
apply_to: [code, skills]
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
