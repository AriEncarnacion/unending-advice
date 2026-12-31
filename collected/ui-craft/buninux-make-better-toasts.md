---
type: Collected Advice
title: "Dmitrii Bunin: Six concrete refinements that make UI toasts calmer and harder to misclick"
description: Improve toast ergonomics by moving the close button outside the top-right corner with a radial countdown timer, expanding the primary Undo action into a full-height hit zone, dropping harsh borders for subtle shadow/glow, and stacking multiple toasts cleanly.
resource: https://x.com/buninux/status/2131364671446024498
tags:
  - ui-craft
  - toasts
  - hit-area
  - micro-interactions
  - notifications
status: stable
sources:
  - id: x-2131364671446024498
    resource: https://x.com/buninux/status/2131364671446024498
    title: Dmitrii Bunin (@buninux) on X (video)
    author: human:buninux
    x-ua-post-id: "2131364671446024498"
    x-ua-published-at: 2026-12-11T12:25:11.000Z
    x-ua-author-id: "3355059467"
    x-ua-conversation-id: "2131364671446024498"
x-ua-id: buninux-make-better-toasts
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Dmitrii Bunin (@buninux)
  handle: buninux
  x_user_id: "3355059467"
  actor: human:buninux
x-ua-posted-at: 2026-12-11T12:25:11.000Z
x-ua-posted-at-basis: x-2131364671446024498
x-ua-latest-source-at: 2026-12-11T12:25:11.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
  - plan-files
x-ua-why:
  summary: Placing a tiny Undo pill right beside an inline close X causes accidental dismissals; detaching the close button outside the top-right corner with a visible auto-dismiss timer ring frees the entire right end of the toast for a generous, impossible-to-miss primary action target.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/buninux-make-better-toasts.png
  alt: Dithered blue ink drawing of two stacked rounded index trays with a wide brass push-plate on the right end and a pink-highlighted detached circular pocket timer pinned outside the top-right corner.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2131364671446024498
    posted-at: 2026-12-11T12:25:11.000Z
    recorded-at: 2026-12-30
    author: human:buninux
    why: Placing a tiny Undo pill right beside an inline close X causes accidental dismissals; detaching the close button outside the top-right corner with a visible auto-dismiss timer ring frees the entire right end of the toast for a generous, impossible-to-miss primary action target.
---

# Dmitrii Bunin: Six concrete refinements that make UI toasts calmer and harder to misclick

Sources:

- [Dmitrii Bunin (@buninux) on X](https://x.com/buninux/status/2131364671446024498) — Dec 11, 2026 (step-by-step video)

## Why it works

**Separate destructive dismiss from the primary action.** *Inferred from the 6-step redesign in Dmitrii's video:* Standard toasts cram a small `Undo` pill right next to an inline `×` close icon, making it easy to dismiss when trying to undo a transient action. Moving the close button *outside* the toast card frees the entire right side for a full-height primary action button, while wrapping the detached `×` in a countdown ring tells the user exactly how much time remains before auto-dismiss.

## The 6 Refinements (from video)

1. **Move the close button out of the container:** Removes the inline `×` from beside `Undo`.
2. **Pin the close icon to the top-right corner:** `touch 28px · icon 24px · offset 4px`.
3. **Expand the main action area:** Grow `Undo` from a cramped `54 × 28` pill into a full-height `81 × 76` right-side hit zone (`radius 18 → 22`) separated by a subtle vertical hairline.
4. **Improve typography and shadows:** Soften title weight (`500 → 380`), tighten title/subtitle `gap 4 → 2`, remove the `1px` outer border (`border 1 → 0`), and rely on a clean soft shadow (`glow = 0.5`).
5. **Add a countdown timer ring to the close button:** A circular progress stroke around the detached `×` communicates remaining lifetime without adding a loud progress bar across the toast.
6. **Stack multiple toasts:** Offset queued toasts behind the active one (`offset = 14`); as Dmitrii noted in replies, once the front toast dismisses, the next toast's close button surfaces cleanly.

## How to Apply

- **Code / Skills:** When building or customizing toast notifications in a design system, give the primary action (e.g., `Undo`) a generous full-height hit zone and keep dismiss controls visually and spatially separated.
