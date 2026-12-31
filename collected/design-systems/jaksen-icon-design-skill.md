---
type: Collected Advice
title: "Jaksen: Open-source icon-design skill with host-system matching and optical review"
description: A cross-agent icon-design skill (Claude Code, Codex, Cursor) that reuses the host icon set first, draws gap icons matching host geometry and stroke weight across styles (Lucide, Phosphor, Tabler, Pixelarticons, Duotone), and verifies them optically beside UI text.
resource: https://github.com/Jaksenc/icon-design
tags:
  - icons
  - svg
  - design-systems
  - skills
  - optical-alignment
status: stable
sources:
  - id: x-2130857498949169598
    resource: https://x.com/jaksen/status/2130857498949169598
    title: Jaksen (@jaksen) on X — open-sourcing icon-design skill
    author: human:jaksen
    x-ua-post-id: "2130857498949169598"
    x-ua-published-at: 2026-12-10T02:49:51.000Z
    x-ua-author-id: "1771555269341761536"
    x-ua-conversation-id: "2130857498949169598"
  - id: github-jaksenc-icon-design
    resource: https://github.com/Jaksenc/icon-design
    title: Jaksenc/icon-design
    author: human:jaksen
    x-ua-published-at: 2026-12-10
  - id: x-2131561931005739038
    resource: https://x.com/jaksen/status/2131561931005739038
    title: Jaksen (@jaksen) on X — tested across 5 distinct icon systems
    author: human:jaksen
    x-ua-post-id: "2131561931005739038"
    x-ua-published-at: 2026-12-12T01:29:01.000Z
    x-ua-author-id: "1771555269341761536"
    x-ua-conversation-id: "2131561931005739038"
x-ua-id: jaksen-icon-design-skill
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: Jaksen (@jaksen)
  handle: jaksen
  x_user_id: "1771555269341761536"
  actor: human:jaksen
x-ua-posted-at: 2026-12-10T02:49:51.000Z
x-ua-posted-at-basis: x-2130857498949169598
x-ua-latest-source-at: 2026-12-12T01:29:01.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - skills
  - code
x-ua-why:
  summary: Agents routinely invent mismatched SVGs instead of reusing the app's icon library or checking optical weight at UI sizes; enforcing a strict reuse-first hierarchy, on-demand single-reference loading, and 16px/24px light+dark optical checks lets one skill adapt cleanly across stroke, pixel, and duotone icon families.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/jaksen-icon-design-skill.png
  alt: Dithered blue ink drawing of a wooden letterpress tray holding uniform metal icon stamps on the left and a pink-highlighted freshly carved custom brass stamp and engraving burin on the right.
x-ua-version: 2
x-ua-revisions:
  - version: 1
    type: create
    source: x-2130857498949169598
    posted-at: 2026-12-10T02:49:51.000Z
    recorded-at: 2026-12-30
    author: human:jaksen
    why: Agents routinely invent mismatched SVGs instead of reusing the app's icon library or checking optical weight at UI sizes; enforcing a strict reuse-first hierarchy, on-demand single-reference loading, and 16px/24px light+dark optical checks keeps custom icons indistinguishable from the host set.
  - version: 2
    type: update
    source: x-2131561931005739038
    posted-at: 2026-12-12T01:29:01.000Z
    recorded-at: 2026-12-30
    author: human:jaksen
    change: Added multi-family proof across 5 distinct icon systems (Lucide, Phosphor, Tabler, Pixelarticons, Phosphor Duotone), reusing 8 existing icons and drawing 4 missing ones to match each system.
    why: Shows that inspecting existing host SVGs before drawing generalizes beyond standard rounded-stroke sets to pixel-grid and duotone families without per-library hardcoding.
---

# Jaksen: Open-source icon-design skill with host-system matching and optical review

> **Updated 2026-12-12 (v2):** Jaksen demonstrated the skill across five distinct icon families—Lucide, Phosphor, Tabler, Pixelarticons, and Phosphor Duotone—reading 8 existing icons, reusing them, and drawing 4 missing icons (`Easing Curve`, `Backdrop Blur`, `Mesh Gradient`, `Prototype Link`) to match each family's stroke weight, pixel grid, or duotone fill.

Sources:

- [Jaksen (@jaksen) on X](https://x.com/jaksen/status/2130857498949169598) — Dec 10, 2026 (open-source release)
- [Jaksenc/icon-design](https://github.com/Jaksenc/icon-design) (`npx skills add Jaksenc/icon-design -g`)
- [Jaksen (@jaksen) follow-up demo](https://x.com/jaksen/status/2131561931005739038) — Dec 12, 2026 (5 icon systems in action)

## Why it works

**Reuse first, match geometry second, verify optically.** Left unguided, coding agents draw ad-hoc SVGs with inconsistent stroke weights, viewBoxes, and off-center optical mass. The `icon-design` skill forces a three-step hierarchy: (1) reuse the host icon package for standard concepts, (2) use the authoritative design export/repo asset when present, and (3) draw a custom SVG only for a genuine gap, matching the host's geometry, paint, and `<Icon>` wrapper—then verify it beside real UI text at 16px (1.25px stroke) and 24px (1.5px stroke) on both light and dark backgrounds.

**Token-disciplined reference routing.** The skill splits guidance into 9 focused reference docs (`choose-a-symbol.md`, `reference-matching.md`, `interface-design.md`, `system-decisions.md`, `design-principles.md`, `vector-construction.md`, `optical-review.md`, `review-loop.md`, `delivery.md`) and instructs the agent to read only the single primary reference for the task, opening a second only when another decision is genuinely open.

**Proven across disparate visual styles (v2).** Because the skill inspects existing host icons before drawing, it adapts cleanly across rounded-stroke sets (Lucide, Tabler), pixel-grid sets (Pixelarticons), and duotone sets (Phosphor Duotone) without hardcoding library-specific rules.

## How to Apply

- **Skills:** Install via `npx skills add Jaksenc/icon-design -g` or mirror its 3-tier reuse hierarchy and 1-primary-reference routing pattern in your own design-system skills.
- **Code:** Audit custom SVGs beside real UI text at 16px and 24px on both light and dark surfaces before shipping.

## Revision History

- **v1 (2026-12-10):** Initial open-source release of `icon-design` skill and 3-tier host-matching workflow.
- **v2 (2026-12-12):** Verified generalization across 5 icon families (Lucide, Phosphor, Tabler, Pixelarticons, Phosphor Duotone), reusing existing icons and synthesizing only missing ones.
