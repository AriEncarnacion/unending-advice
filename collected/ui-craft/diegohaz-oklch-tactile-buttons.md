---
entry_kind: collected
id: diegohaz-oklch-tactile-buttons
title: "Single-token OKLCH tactile CSS buttons"
category: ui-craft
tags: [css, buttons, oklch, relative-colors, tactile, shadows]
author: "@diegohaz"
source_url: "https://x.com/diegohaz/status/2133743339505651786"
date_saved: "2026-12-25"
summary: "Single-token tactile CSS buttons powered by OKLCH relative colors, dual inset shadows, and a bottom-anchored non-uniform press squish."
apply_to: [code, skills, plan-files]
---

# Single-token OKLCH tactile CSS buttons

Source: [Diego Haz on X, Dec 17, 2026](https://x.com/diegohaz/status/2133743339505651786)

## Core Takeaway

Drive every highlight, shadow, and gradient from one `--color` using OKLCH relative colors. Skip standard borders. Use dual inset shadows at rest, then invert the lighting and squish from the bottom on press so the control feels physical without extra tokens.

## Technical Details / Code

- Derive `--light` as `l + 0.1` and `--dark` as `l - 0.15` from `--color`, so swapping `--color` re-themes the button automatically.
- Skip standard borders. Use dual inset shadows (`inset 0 -0.5px 0.5px var(--dark), inset 0 1px 0.5px var(--light)`) plus a subtle bottom-half gradient (`l + 0.01`).
- On `:active`, flip to a single top inset shadow (`inset 0 0.5px 0.5px var(--dark)`), dip the gradient (`l - 0.02` at 60%), and apply a bottom-anchored squish (`scale: 0.99 0.97; transform-origin: bottom;`), compressing 40px → 38.8px.

```css
.button {
  --color: oklch(0.62 0.19 250);
  --light: oklch(from var(--color) calc(l + 0.1) c h);
  --dark: oklch(from var(--color) calc(l - 0.15) c h);
  --sheen: oklch(from var(--color) calc(l + 0.01) c h);
  border: 0;
  color: oklch(from var(--color) 0.99 0.02 h);
  background:
    linear-gradient(to bottom, transparent 50%, var(--sheen) 50%),
    var(--color);
  box-shadow:
    inset 0 -0.5px 0.5px var(--dark),
    inset 0 1px 0.5px var(--light);
  transform-origin: bottom;
}

.button:active {
  --press: oklch(from var(--color) calc(l - 0.02) c h);
  background:
    linear-gradient(to bottom, transparent 60%, var(--press) 60%),
    var(--color);
  box-shadow: inset 0 0.5px 0.5px var(--dark);
  scale: 0.99 0.97;
  transform-origin: bottom;
}
```

## Caveats / Gotchas

Relative color syntax needs a fallback solid color for older browsers. Keep `:focus-visible` outlines independent of the inset-shadow lighting so keyboard users still get a clear ring. Honor `prefers-reduced-motion` if the press scale is transitioned. Check contrast of the label against `--color` after re-theming.

## How to Apply

- **Code:** Put `--color` on the button or a theme wrapper. Derive light, dark, and sheen locally. Reuse the same rest/active shadow swap for icon buttons and segmented controls.
- **Skills:** In a surfaces or interaction skill, forbid one-off hex hover colors on filled buttons. Require OKLCH relative derivatives from a single token.
- **Plan files:** Specify one fill token per button intent, rest vs press lighting, and the 40px → 38.8px bottom-anchored squish as the press contract.
