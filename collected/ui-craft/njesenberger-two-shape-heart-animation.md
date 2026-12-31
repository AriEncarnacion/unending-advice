---
type: Collected Advice
title: "Nicolas Jesenberger: Build animated hearts from two overlapping wing halves instead of circles + triangle"
description: Constructing a heart icon from two symmetric overlapping half-heart curves rather than two circles plus a bottom triangle simplifies the vector geometry and yields a smoother, more organic micro-interaction bounce.
resource: https://x.com/njesenberger/status/2131420160125001857
tags:
  - svg
  - animation
  - micro-interactions
  - vector-geometry
  - ui-craft
status: stable
sources:
  - id: x-2131420160125001857
    resource: https://x.com/njesenberger/status/2131420160125001857
    title: Nicolas Jesenberger (@njesenberger) — side-by-side comparison video
    author: human:njesenberger
    x-ua-post-id: "2131420160125001857"
    x-ua-published-at: 2026-12-11T16:05:40.000Z
    x-ua-author-id: "999588510"
    x-ua-conversation-id: "2131420160125001857"
  - id: x-2131123631514329265
    resource: https://x.com/njesenberger/status/2131123631514329265
    title: Nicolas Jesenberger (@njesenberger) — original animation trick
    author: human:njesenberger
    x-ua-post-id: "2131123631514329265"
    x-ua-published-at: 2026-12-10T20:27:22.000Z
    x-ua-author-id: "999588510"
    x-ua-conversation-id: "2131123631514329265"
x-ua-id: njesenberger-two-shape-heart-animation
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Nicolas Jesenberger (@njesenberger)
  handle: njesenberger
  x_user_id: "999588510"
  actor: human:njesenberger
x-ua-posted-at: 2026-12-11T16:05:40.000Z
x-ua-posted-at-basis: x-2131420160125001857
x-ua-latest-source-at: 2026-12-11T16:05:40.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: Splitting an animated heart into two overlapping symmetric half-heart wing curves instead of two circles plus a triangle eliminates the rigid seam at the waist and lets both lobes pivot smoothly around the bottom point with cleaner, fewer primitives.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/njesenberger-two-shape-heart-animation.png
  alt: Dithered blue ink drawing of two circles and a triangle on the left beside two pink-highlighted symmetric teardrop wing stencils overlapping at a central pivot pin on the right.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2131420160125001857
    posted-at: 2026-12-11T16:05:40.000Z
    recorded-at: 2026-12-30
    author: human:njesenberger
    why: Splitting an animated heart into two overlapping symmetric half-heart wing curves instead of two circles plus a triangle eliminates the rigid seam at the waist and lets both lobes pivot smoothly around the bottom point with cleaner, fewer primitives.
---

# Nicolas Jesenberger: Build animated hearts from two overlapping wing halves instead of circles + triangle

Sources:

- [Nicolas Jesenberger (@njesenberger) on X](https://x.com/njesenberger/status/2131420160125001857) — Dec 11, 2026 (side-by-side wireframe comparison video)
- [Original animation post](https://x.com/njesenberger/status/2131123631514329265) — Dec 10, 2026

## Why it works

**Decompose animated icons along their motion axes, not static geometric primitives.** *Inferred from the side-by-side wireframe comparison in the video:* The classic way to construct a heart (two circles + a bottom triangle) creates three separate primitives whose seams become visible or stiff when the lobes rotate asymmetrically during a playful like-button bounce. Rebuilding the heart as **two overlapping symmetric teardrop/wing halves** anchored at the bottom tip gives a continuous outer silhouette while letting each half rotate independently with fewer vector nodes.

## How to Apply

- **Code / Skills:** When animating symmetric SVG icons (hearts, bookmarks, checkmarks, butterflies), decompose the vector into overlapping motion-aligned halves that share a pivot rather than static primitive shapes.
