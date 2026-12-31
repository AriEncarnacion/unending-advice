---
type: Collected Advice
title: "Jhey Tompkins: Slide mesh rows together through a WebGL funnel instead of stretching"
description: "When recreating macOS Genie-style funnel animations with a WebGL mesh grid, moving bottom rows first while top rows lag stretches the dialog awkwardly; translating all rows downward together while narrowing each row to match the funnel width at its Y position creates an authentic sliding motion."
resource: https://x.com/jh3yy/status/2133909826623181186
tags:
  - webgl
  - animation
  - motion
  - shaders
  - ui-craft
status: stable
sources:
  - id: x-2133909826623181186
    resource: https://x.com/jh3yy/status/2133909826623181186
    title: Jhey Tompkins (@jh3yy) on X — WebGL funnel mesh comparison
    author: human:jh3yy
    x-ua-post-id: "2133909826623181186"
    x-ua-published-at: 2026-12-18T12:58:43.000Z
    x-ua-author-id: "2396811776"
    x-ua-conversation-id: "2133909826623181186"
x-ua-id: jh3yy-webgl-funnel-mesh-deformation
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Jhey Tompkins (@jh3yy)
  handle: jh3yy
  x_user_id: "2396811776"
  actor: human:jh3yy
x-ua-posted-at: 2026-12-18T12:58:43.000Z
x-ua-posted-at-basis: x-2133909826623181186
x-ua-latest-source-at: 2026-12-18T12:58:43.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
x-ua-why:
  summary: "Moving bottom mesh vertices earlier than top vertices makes a minimizing dialog elongate and warp like rubber instead of gliding; advancing every horizontal mesh row downward together while constraining each row's X width to the funnel profile at its current Y coordinate produces the crisp, physical macOS Genie slide—verified by overlaying screen recordings of macOS itself."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/jh3yy-webgl-funnel-mesh-deformation.png
  alt: Dithered blue ink drawing of a rectangular drafting wireframe mesh grid descending into a tapered funnel with pink-highlighted narrowing horizontal rows.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2133909826623181186
    posted-at: 2026-12-18T12:58:43.000Z
    recorded-at: 2026-12-30
    author: human:jh3yy
    why: Translating mesh rows uniformly along Y while narrowing each row to the funnel curve preserves aspect ratio and eliminates rubbery stretching during minimize transitions.
---

# Jhey Tompkins: Slide mesh rows together through a WebGL funnel instead of stretching

Sources:

- [Jhey Tompkins (@jh3yy) on X](https://x.com/jh3yy/status/2133909826623181186) — Dec 18, 2026 (before/after wireframe comparison video + thread)

## Why it works

- In a naive WebGL mesh deformation, staggering vertical progress so bottom rows reach the dock before top rows start moving stretches the dialog vertically into an unnatural rubber cone.
- Treating the funnel as a spatial boundary rather than a per-row delay—moving all horizontal mesh rows downward together while narrowing each row's X span to fit the funnel profile at its current Y—keeps typography and UI proportions cohesive as the window slides into the target icon.
- To calibrate the curve accurately rather than guessing easing functions, Jhey captured automated screen recordings of native macOS minimize transitions and overlaid/measured the wireframe geometry directly against the reference frames.

## How to Apply

- When building mesh-based UI transitions (minimize, suction, portal effects), decouple vertical translation from horizontal funnel clamping: compute each row's target width as a function of its current Y position through the funnel rather than staggering Y progress per row.
- Overlay a visible wireframe grid and frame-step against a screen recording of your physical or OS reference so distortion bugs stand out immediately.
