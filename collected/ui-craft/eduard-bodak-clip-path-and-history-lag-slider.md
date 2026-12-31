---
type: Collected Advice
title: "Eduard Bodak: Clip-path card slider with position-history lag"
description: "Keep every slider card permanently at full size and mask it with clip-path: inset(), then sample a timestamped position history at 10ms per slot from center so outer cards follow the center card like a physical chain without reordering."
resource: https://x.com/eduardbodak/status/2136425637116072378
tags:
  - ui-craft
  - css
  - clip-path
  - animation
  - motion
  - sliders
status: stable
sources:
  - id: x-2136051105914130679
    resource: https://x.com/eduardbodak/status/2136051105914130679
    title: "Eduard Bodak (@eduardbodak) on X — Every card in this slider is always at full size, just clipped"
    author: human:eduardbodak
    x-ua-post-id: "2136051105914130679"
    x-ua-published-at: 2026-12-24T10:47:24.000Z
    x-ua-author-id: "1630698422129897479"
    x-ua-conversation-id: "2136051105914130679"
  - id: x-2136425637116072378
    resource: https://x.com/eduardbodak/status/2136425637116072378
    title: "Eduard Bodak (@eduardbodak) on X — Position-history lag so outer cards follow the center card like a chain"
    author: human:eduardbodak
    x-ua-post-id: "2136425637116072378"
    x-ua-published-at: 2026-12-25T11:35:39.000Z
    x-ua-author-id: "1630698422129897479"
    x-ua-conversation-id: "2136425637116072378"
x-ua-id: eduard-bodak-clip-path-and-history-lag-slider
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Eduard Bodak (@eduardbodak)
  handle: eduardbodak
  x_user_id: "1630698422129897479"
  actor: human:eduardbodak
x-ua-posted-at: 2026-12-25T11:35:39.000Z
x-ua-posted-at-basis: x-2136425637116072378
x-ua-latest-source-at: 2026-12-25T11:35:39.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
x-ua-why:
  summary: "Resizing slider cards distorts embedded media, while lockstep translation feels mechanical and independent springs can overtake each other out of order; pairing full-size clip-path: inset() masking with time-delayed position history gives media-safe expansion plus order-preserving chain follow-through."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/eduard-bodak-clip-path-and-history-lag-slider.png
  alt: Dithered blue ink horizontal row of tall film cards viewed through stepped aperture masks, with the center full-height card highlighted in pink leading progressively clipped flanking cards along a trailing motion curve.
x-ua-version: 2
x-ua-revisions:
  - version: 1
    type: create
    source: x-2136051105914130679
    posted-at: 2026-12-24T10:47:24.000Z
    recorded-at: 2026-12-30
    author: human:eduardbodak
    snapshot: /history/eduard-bodak-clip-path-and-history-lag-slider/v1.md
    why: "Masking full-size cards with clip-path: inset() avoids squeezing or zooming inner images and video during slider focus transitions."
  - version: 2
    type: update
    source: x-2136425637116072378
    posted-at: 2026-12-25T11:35:39.000Z
    recorded-at: 2026-12-30
    author: human:eduardbodak
    why: Added position-history lag (10ms per slot from center) so flanking cards replay the center card's trajectory like a pulled chain without ever swapping order.
---

# Clip-path card slider with position-history lag

## Why it works

Standard card sliders fail on two fronts: resizing cards distorts embedded images and video, and moving all cards rigidly in lockstep feels mechanical while independent springs can overtake each other out of order. Pairing full-size `clip-path: inset()` masking with time-delayed position history gives media-safe expansion plus organic chain-like follow-through that guarantees cards stay strictly ordered.

## Key details

- **Distortion-free masking (v1)**: Keep every card permanently at full size and animate only `card.style.clipPath = `inset(${ends}% ${sides}%)``. As a card enters the center slot, its aperture opens from the inside out without squeezing, zooming, or triggering layout reflow.
- **Position-history lag (v2)**: Record each frame's center scroll position into a timestamped buffer (`history.push({ time, position })`), then sample a delayed target for every flanking card proportional to its slot distance from center: `card.goal = positionAt(time - Math.abs(slot) * 10)`.
- **Order-preserving follow-through**: Because every outer card replays the exact historical trajectory of the center card 10ms per slot later, pulling the center feels like pulling a physical chain from the middle—fluid momentum with zero card-order inversion.

## How to apply

When building horizontal media sliders, dock magnification strips, or stacked card decks, separate visual reveal (`clip-path: inset()`) from spatial follow-through (a lightweight `{ time, position }` history sampler keyed by `Math.abs(slot) * delayMs`).
