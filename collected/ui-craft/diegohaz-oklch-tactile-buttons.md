---
type: Collected Advice
title: Single-token OKLCH tactile CSS buttons
description: Single-token tactile CSS buttons powered by OKLCH relative colors,
  dual inset shadows, and a bottom-anchored non-uniform press squish.
resource: https://x.com/diegohaz/status/2133743339505651786
tags:
  - css
  - buttons
  - oklch
  - relative-colors
  - tactile
  - shadows
status: stable
sources:
  - id: x-2133743339505651786
    resource: https://x.com/diegohaz/status/2133743339505651786
    title: "@diegohaz on X"
    author: human:diegohaz
    x-ua-post-id: "2133743339505651786"
    x-ua-published-at: 2026-12-18T01:57:09.000Z
    x-ua-author-id: "56391956"
    x-ua-conversation-id: "2133743339505651786"
x-ua-id: diegohaz-oklch-tactile-buttons
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: "@diegohaz"
  handle: diegohaz
  x_user_id: "56391956"
  actor: human:diegohaz
x-ua-posted-at: 2026-12-18T01:57:09.000Z
x-ua-posted-at-basis: x-2133743339505651786
x-ua-latest-source-at: 2026-12-18T01:57:09.000Z
x-ua-saved-at: 2026-12-25
x-ua-apply-to:
  - code
  - skills
  - plan-files
x-ua-why:
  summary: Single-token tactile CSS buttons powered by OKLCH relative colors, dual
    inset shadows, and a bottom-anchored non-uniform press squish.
  section: Core Takeaway
x-ua-thumbnail:
  resource: /assets/thumbnails/diegohaz-oklch-tactile-buttons.png
  alt: Dithered drawing of two blue circular buttons flanking a raised pink
    rectangular button.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2133743339505651786
    posted-at: 2026-12-18T01:57:09.000Z
    recorded-at: 2026-12-25
    author: human:diegohaz
    why: Single-token tactile CSS buttons powered by OKLCH relative colors, dual
      inset shadows, and a bottom-anchored non-uniform press squish.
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
