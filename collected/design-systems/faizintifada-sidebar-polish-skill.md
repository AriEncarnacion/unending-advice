---
type: Collected Advice
title: "Faiz Intifada: Parametric sidebar polish from five base CSS knobs"
description: An open-source /sidebar-polish skill (julianromli/ai-skills) that derives every sidebar coordinate from five base CSS custom properties on the app shell so icons share one vertical spine, right controls mirror the left, rows touch cleanly, and collapsing to an icon rail moves icons 0px.
resource: https://github.com/julianromli/ai-skills
tags:
  - design-systems
  - css-tokens
  - navigation
  - motion
  - skills
  - alignment
status: stable
sources:
  - id: x-2133098019855782207
    resource: https://x.com/faizintifada/status/2133098019855782207
    title: Faiz Intifada (@faizintifada) on X — /sidebar-polish skill demo
    author: human:faizintifada
    x-ua-post-id: "2133098019855782207"
    x-ua-published-at: 2026-12-16T07:12:53.000Z
    x-ua-author-id: "1181249614550192132"
    x-ua-conversation-id: "2133098019855782207"
  - id: github-julianromli-sidebar-polish
    resource: https://github.com/julianromli/ai-skills/blob/main/skills/sidebar-polish/SKILL.md
    title: "julianromli/ai-skills — sidebar-polish SKILL.md"
    author: human:faizintifada
    x-ua-published-at: 2026-12-16
x-ua-id: faizintifada-sidebar-polish-skill
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: Faiz Intifada (@faizintifada)
  handle: faizintifada
  x_user_id: "1181249614550192132"
  actor: human:faizintifada
x-ua-posted-at: 2026-12-16T07:12:53.000Z
x-ua-posted-at-basis: x-2133098019855782207
x-ua-latest-source-at: 2026-12-16T07:12:53.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - skills
  - code
x-ua-why:
  summary: Hand-tuned pixel offsets in sidebars inevitably drift across headers, nav rows, footers, and collapsed rails — causing misaligned icons, mismatched top-bar midlines, and visible 8px icon jumps during collapse; deriving every coordinate from five base CSS custom properties on the app shell locks icons onto one vertical spine, mirrors right controls automatically, and keeps icons stationary (0px shift) when collapsing.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/faizintifada-sidebar-polish-skill.png
  alt: Dithered blue ink drawing of a drafting T-square and pink-highlighted vertical plumb spine aligned along a sliding cabinet drawer frame with a curved guide rail.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2133098019855782207
    posted-at: 2026-12-16T07:12:53.000Z
    recorded-at: 2026-12-30
    author: human:faizintifada
    why: Deriving all sidebar alignment, rail width, and top-bar height from five base CSS tokens eliminates drift, aligns icons on one vertical spine, and prevents icon jump during collapse.
---

# Faiz Intifada: Parametric sidebar polish from five base CSS knobs

Sources:

- [Faiz Intifada (@faizintifada) on X](https://x.com/faizintifada/status/2133098019855782207) — Dec 16, 2026 (`npx skills add julianromli/ai-skills --skill sidebar-polish`)
- [julianromli/ai-skills — sidebar-polish SKILL.md](https://github.com/julianromli/ai-skills/blob/main/skills/sidebar-polish/SKILL.md)

## Why it works

- Most sidebar polish bugs come from hardcoding independent pixel paddings per region (header, nav items, section titles, footer avatar), which breaks symmetry, misaligns the sidebar header with the adjacent page top bar, and causes icons to jump horizontally (e.g. 8px) when collapsing to an icon rail.
- Defining **only five base CSS custom properties** on the shared `.app-shell` container (`--sb-pad`, `--sb-icon`, `--sb-gap`, `--sb-row`, `--sb-radius`) lets every alignment coordinate be computed mathematically so changing `--sb-row` (`28px` compact / `32px` default / `40px` spacious) rescales the entire sidebar without breaking symmetry.
- Using a fast ease-out curve (`200ms cubic-bezier(0.23, 1, 0.32, 1)` — reaching 24% progress on frame 1 instead of 0% with sluggish ease-in curves) makes collapse/expand feel immediate while keeping every icon stationary on its spine.

## The Five Alignment Rules & Derived Tokens

1. **One vertical icon spine:** Brand monogram, nav icons, and footer avatar all center on `--sb-spine = calc(var(--sb-pad) + var(--sb-row) / 2)` (with `--sb-inset = calc((var(--sb-row) - var(--sb-icon)) / 2)`, so horizontal and vertical inset inside each row pill match). Keep the footer avatar equal to `--sb-icon` so the footer label stays on the exact same `textX` edge.
2. **One vertical label edge:** All nav labels start at `spine + icon/2 + gap`; section headings align with the left edge of the icon column (`pad + inset + 1px optical nudge`).
3. **Mirrored right spine:** Trailing icon buttons, badges, chevrons, and the collapse toggle center on `sidebarWidth - spine`. Position the collapse button at `left: calc(100% - var(--sb-pad) - var(--sb-row))` so it rides the right edge during animation and lands cleanly on the spine when collapsed.
4. **Touching rows, spaced groups:** `0px` gap between sibling rows inside a section so active/hover pills stack continuously; separate groups with `--sb-section = calc(var(--sb-row) / 2)`.
5. **Shared header/top-bar midline & collapsed rail math:** Sidebar header, footer, and adjacent main top bar all use `--sb-band = calc(var(--sb-row) + 2 * var(--sb-pad))`, and the collapsed icon rail width is `--sidebar-width-icon = calc(var(--sb-row) + 2 * var(--sb-pad))` (48px at default 32px rows).

## How to Apply

- Put the five base knobs and derived `calc()` tokens on the outer `.app-shell` wrapper (not just the sidebar root) so the main content top bar inherits `--sb-band` automatically.
- Use `overflow-x: clip; overflow-y: auto;` on the scrolling nav region (never `overflow: hidden` on the sidebar root, which clips focus rings and tooltips).
- Audit any existing sidebar by measuring icon center X, label left X, right-control center X, and icon displacement during collapse; replace every raw pixel offset with its derived token until icon collapse displacement is `0px`.
