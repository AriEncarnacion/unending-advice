---
type: Collected Advice
title: "Emil Kowalski: Use mix-blend-mode: plus-lighter for text over colorful backgrounds"
description: "Lowering opacity on text over colored or patterned backgrounds mixes the text with the surface and looks muddy; mix-blend-mode: plus-lighter adds the text color to the background so it behaves like emitted light, used selectively on textured surfaces."
resource: https://x.com/emilkowalski/status/2132510977698783668
tags:
  - css
  - blend-modes
  - typography
  - ui-craft
  - visual-polish
status: stable
sources:
  - id: x-2132510977698783668
    resource: https://x.com/emilkowalski/status/2132510977698783668
    title: Emil Kowalski (@emilkowalski) on X — mix-blend-mode plus-lighter demo
    author: human:emilkowalski
    x-ua-post-id: "2132510977698783668"
    x-ua-published-at: 2026-12-14T16:20:11.000Z
    x-ua-author-id: "1255500442898964481"
    x-ua-conversation-id: "2132510977698783668"
  - id: x-2132531193526599725
    resource: https://x.com/emilkowalski/status/2132531193526599725
    title: Emil Kowalski (@emilkowalski) reply — when to use plus-lighter selectively
    author: human:emilkowalski
    x-ua-post-id: "2132531193526599725"
    x-ua-published-at: 2026-12-14T17:40:31.000Z
    x-ua-author-id: "1255500442898964481"
    x-ua-conversation-id: "2132510977698783668"
x-ua-id: emil-kowalski-plus-lighter-text
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Emil Kowalski (@emilkowalski)
  handle: emilkowalski
  x_user_id: "1255500442898964481"
  actor: human:emilkowalski
x-ua-posted-at: 2026-12-14T16:20:11.000Z
x-ua-posted-at-basis: x-2132510977698783668
x-ua-latest-source-at: 2026-12-14T17:40:31.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
x-ua-why:
  summary: "Standard alpha opacity blends text color toward the background hue, washing out contrast and making secondary text over colorful gradients or textures look muddy; mix-blend-mode: plus-lighter adds the text luminance onto the background so type stays crisp and luminous like light, while staying strictly opt-in for patterned or rich surfaces."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/emil-kowalski-plus-lighter-text.png
  alt: Dithered blue ink drawing of two overlapping optical glass lenses over a striped pattern swatch with a pink-highlighted luminous overlap zone.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2132510977698783668
    posted-at: 2026-12-14T16:20:11.000Z
    recorded-at: 2026-12-30
    author: human:emilkowalski
    why: Alpha opacity muddies text over colored or textured backgrounds by interpolating toward the backdrop; plus-lighter adds luminance instead so text behaves like light when used selectively.
---

# Emil Kowalski: Use `mix-blend-mode: plus-lighter` for text over colorful backgrounds

Sources:

- [Emil Kowalski (@emilkowalski) on X](https://x.com/emilkowalski/status/2132510977698783668) — Dec 14, 2026 (video comparison: `opacity: 0.5` vs `mix-blend-mode: plus-lighter` and `color-dodge`)
- [Follow-up reply on selective usage](https://x.com/emilkowalski/status/2132531193526599725) — Dec 14, 2026

## Why it works

- Reducing `opacity` on light text over a rich gradient or dark textured surface averages the foreground and background channels together, which desaturates the text and makes it look muddy or murky.
- `mix-blend-mode: plus-lighter` uses additive blending: it adds the text's RGB values to the pixels beneath it, so the text responds to local highlights and textures in the backdrop as if it were emitted light rather than translucent paint.
- Because the effect is only visually rewarding when the background has a vivid gradient or subtle texture, applying it selectively avoids unnecessary compositing cost and keeps ordinary solid-surface typography predictable.

## The Technique

- Replace `opacity: 0.5` (or semi-transparent white) on display headings or nav links over gradients/textured dark backdrops with `mix-blend-mode: plus-lighter` (paired with a tuned foreground color, and optionally compared against `color-dodge` on very dark textured surfaces as shown in Emil's video).
- Do not apply it globally to all text in an app; reserve it for hero headers, media overlays, or textured navigation bars where the backdrop varies behind the glyphs.

## How to Apply

- When styling secondary or atmospheric text over a colorful gradient or dark patterned background, test `mix-blend-mode: plus-lighter` side-by-side against `opacity` and check legibility across the brightest region of the backdrop.
- Keep default body copy on standard solid color tokens so contrast ratios remain deterministic and easy to audit.
