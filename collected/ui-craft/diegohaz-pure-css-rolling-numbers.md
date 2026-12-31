---
type: Collected Advice
title: Pure CSS rolling number counter
description: Pure CSS rolling number counter using @property, CSS math
  (round/mod/clamp), forward carry rollovers, and accessible screen-reader
  fallback.
resource: https://x.com/diegohaz/status/2131907109495201991
tags:
  - css
  - counters
  - property
  - animation
  - accessibility
  - math
status: stable
sources:
  - id: x-2131907109495201991
    resource: https://x.com/diegohaz/status/2131907109495201991
    title: "@diegohaz on X"
    author: human:diegohaz
    x-ua-post-id: "2131907109495201991"
    x-ua-published-at: 2026-12-13T00:20:38.000Z
    x-ua-author-id: "56391956"
    x-ua-conversation-id: "2131907109495201991"
  - id: codepen-io-diegohaz-pen-ogwoqww
    resource: https://codepen.io/diegohaz/pen/ogWOQWw
    title: Pure CSS rolling number counter
    author: human:diegohaz
x-ua-id: diegohaz-pure-css-rolling-numbers
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: "@diegohaz"
  handle: diegohaz
  x_user_id: "56391956"
  actor: human:diegohaz
x-ua-posted-at: 2026-12-13T00:20:38.000Z
x-ua-posted-at-basis: x-2131907109495201991
x-ua-latest-source-at: 2026-12-13T00:20:38.000Z
x-ua-saved-at: 2026-12-25
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: Pure CSS rolling number counter using @property, CSS math
    (round/mod/clamp), forward carry rollovers, and accessible screen-reader
    fallback.
  section: Core Takeaway
x-ua-thumbnail:
  resource: /assets/thumbnails/diegohaz-pure-css-rolling-numbers.png
  alt: Dithered pink mechanical counter with five rolling digit drums.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2131907109495201991
    posted-at: 2026-12-13T00:20:38.000Z
    recorded-at: 2026-12-25
    author: human:diegohaz
    why: Pure CSS rolling number counter using @property, CSS math
      (round/mod/clamp), forward carry rollovers, and accessible screen-reader
      fallback.
---

# Pure CSS rolling number counter

Sources: [Diego Haz on X, Dec 12, 2026](https://x.com/diegohaz/status/2131907109495201991) · [CodePen](https://codepen.io/diegohaz/pen/ogWOQWw)

## Core Takeaway

Each digit is a clipped column of `0–9` plus a trailing `0`. CSS math picks the visible numeral from a registered `--value`, a carry rolls `9 → 0` forward, and a screen-reader fallback prints the full number once.

## Technical Details / Code

- Render `"0\A 1\A ... 9\A 0"` in `.digit::before` (`white-space: pre`), clip `.digit` to `height: 1lh; overflow: clip; font-variant-numeric: tabular-nums;`, and register `@property --value` as `<number>` so `transition: --value 0.6s ease-out` interpolates smoothly (wrapped in `prefers-reduced-motion: no-preference`).
- Compute each digit with `round(down, var(--value) / var(--place))` and `mod(..., 10)`, then add carry math (`--rest: mod(var(--value), var(--place))`, `--carry: max(0, var(--rest) - var(--place) + 1)`) so `9 → 0` rolls forward into the trailing `0` instead of sliding backward.
- Hide leading zeros and commas with `--show: clamp(0, var(--value) - var(--place) + 1, 1)` on `opacity` and `max-width: calc(var(--show) * 1em)`. Print the full value once for screen readers.

```css
@property --value {
  syntax: "<number>";
  inherits: true;
  initial-value: 0;
}

.number {
  display: inline-flex;
  counter-reset: value calc(var(--value));
}

@media (prefers-reduced-motion: no-preference) {
  .number {
    transition: --value 0.6s ease-out;
  }
}

.digit {
  --digit: mod(round(down, var(--value) / var(--place)), 10);
  --rest: mod(var(--value), var(--place));
  --carry: max(0, var(--rest) - var(--place) + 1);
  --show: clamp(0, var(--value) - var(--place) + 1, 1);
  height: 1lh;
  overflow: clip;
  font-variant-numeric: tabular-nums;
  opacity: var(--show);
  max-width: calc(var(--show) * 1em);
}

.digit::before {
  content: "0\A 1\A 2\A 3\A 4\A 5\A 6\A 7\A 8\A 9\A 0";
  white-space: pre;
  display: block;
  translate: 0 calc((var(--digit) + var(--carry)) * -1lh);
}

.number::after {
  content: counter(value);
}
```

Diego’s note: `--value` itself is what transitions, so it has to be a registered `@property`. The live CodePen also uses a counter plus `::after` so assistive tech reads the number once.

## Caveats / Gotchas

Without `@property`, `--value` jumps instead of interpolating. Carry math is what keeps `9 → 0` rolling forward; dropping it makes the column slide backward. Locale grouping is not automatic: commas, thin spaces, and decimal marks need their own markup. Hide the decorative digit columns from assistive tech if the `::after` value is the accessible name. Reduced-motion users should see the number change in place.

## How to Apply

- **Code:** Use this for follower counts, prices, and dashboard stats. Keep `--place` as `1`, `10`, `100`, `1000`. Update `--value` from the server or a tiny script; CSS does the rolling.
- **Skills:** An interaction-details skill should require tabular nums, a reduced-motion path, and a single screen-reader value whenever an agent builds an animated counter.
