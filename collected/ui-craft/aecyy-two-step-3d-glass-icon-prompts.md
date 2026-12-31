---
type: Collected Advice
title: "Szymon: Split 3D glass icon generation into two steps to preserve exact logo geometry"
description: Asking an image model to extrude a 2D logo and render refractive glass in one pass warps sharp corners; extrude to plain matte white first, then apply optical glass material in a second pass with a geometry-lock prompt.
resource: https://x.com/aecyydesign/status/2130739470605635925
tags:
  - image-generation
  - prompting
  - icons
  - 3d-glass
  - workflow
status: stable
sources:
  - id: x-2130739470605635925
    resource: https://x.com/aecyydesign/status/2130739470605635925
    title: Szymon (@aecyydesign) on X (thread)
    author: human:aecyydesign
    x-ua-post-id: "2130739470605635925"
    x-ua-published-at: 2026-12-09T19:00:51.000Z
    x-ua-author-id: "1498743045621223430"
    x-ua-conversation-id: "2130739470605635925"
  - id: x-2130739478444548352
    resource: https://x.com/aecyydesign/status/2130739478444548352
    title: Szymon — Step 1 matte 3D extrusion prompt
    author: human:aecyydesign
    x-ua-post-id: "2130739478444548352"
    x-ua-published-at: 2026-12-09T19:00:53.000Z
    x-ua-author-id: "1498743045621223430"
    x-ua-conversation-id: "2130739470605635925"
  - id: x-2130739483112800602
    resource: https://x.com/aecyydesign/status/2130739483112800602
    title: Szymon — Step 2 optical glass material prompt
    author: human:aecyydesign
    x-ua-post-id: "2130739483112800602"
    x-ua-published-at: 2026-12-09T19:00:54.000Z
    x-ua-author-id: "1498743045621223430"
    x-ua-conversation-id: "2130739470605635925"
x-ua-id: aecyy-two-step-3d-glass-icon-prompts
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Szymon (@aecyydesign)
  handle: aecyydesign
  x_user_id: "1498743045621223430"
  actor: human:aecyydesign
x-ua-posted-at: 2026-12-09T19:00:51.000Z
x-ua-posted-at-basis: x-2130739470605635925
x-ua-latest-source-at: 2026-12-09T19:00:54.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - skills
  - plan-files
x-ua-why:
  summary: Solving 3D extrusion, camera angle, lighting, and optical refraction in a single image-generation pass causes models to warp and soften logo silhouettes; isolating geometry into a matte white first pass lets the second pass swap only the surface material while locking exact proportions.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/aecyy-two-step-3d-glass-icon-prompts.png
  alt: Dithered blue ink drawing of a crisp solid matte white geometric cube on the left beside the exact same geometry cast in pink-highlighted faceted crystal glass on the right.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2130739470605635925
    posted-at: 2026-12-09T19:00:51.000Z
    recorded-at: 2026-12-30
    author: human:aecyydesign
    why: Solving 3D extrusion, camera angle, lighting, and optical refraction in a single image-generation pass causes models to warp and soften logo silhouettes; isolating geometry into a matte white first pass lets the second pass swap only the surface material while locking exact proportions.
---

# Szymon: Split 3D glass icon generation into two steps to preserve exact logo geometry

Sources:

- [Szymon (@aecyydesign) thread on X](https://x.com/aecyydesign/status/2130739470605635925) — Dec 9, 2026

## Why it works

**Decouple geometry from material.** When an image model tries to invent camera rotation, extrusion depth, lighting, and glass refraction from a flat 2D logo all at once, it rounds sharp inner corners and warps the silhouette. Building a plain matte-white 3D base first locks the exact geometry, rotation (35°–45° yaw, 15°–20° upward tilt), and balanced thickness (14%–16% of width). Feeding that 3D render back in with a glass reference image lets the second pass replace *only* the surface material while preserving razor-sharp cusps and cutouts.

## The Two-Step Prompts

**Step 1 — Matte white 3D base (upload 2D logo):**
- Enforce 100% geometric fidelity: no filleting, bridging, or blurring acute clefts or interior V-corners.
- Extrude perpendicular to the front face at 14%–16% of logo width with clean pass-through tunnels for cutouts.
- Rotate ~35°–45° around the vertical axis with ~15°–20° upward tilt; render in uniform opaque matte white plaster/resin on a solid black background with soft top-left studio lighting.

**Step 2 — Optical glass pass (upload Step 1 render + glass reference image):**
- Lock 100% of existing 3D geometry, thickness, and camera angle; replace only the surface material.
- Specify desired tint (e.g., clear crystal, warm amber, sapphire blue), flawless optical-grade polish, realistic internal caustics and faint chromatic dispersion along edges, and an isolated transparent PNG background with refractions contained strictly inside the glass volume.

## How to Apply

- **Skills:** Apply this two-pass "matte geometry first, material second" decomposition whenever generating branded 3D icons or assets with image models so brand geometry never drifts.
