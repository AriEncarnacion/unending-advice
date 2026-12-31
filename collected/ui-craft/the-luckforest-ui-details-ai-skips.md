---
type: Collected Advice
title: "Luckforest: UI micro-details AI skips by default — safe triangles, hold-to-delete, concentric radii, and tabular-nums"
description: "LLMs ship structurally valid UI that still feels subtly generic because they skip physical and perceptual guardrails: submenu safe triangles, asymmetric hold-to-delete friction, concentric border radii, and tabular-nums for live counters."
resource: https://x.com/the_luckforest/status/2136038606888481261
tags:
  - ui-craft
  - micro-interactions
  - border-radius
  - typography
  - menus
status: stable
sources:
  - id: x-2136038606888481261
    resource: https://x.com/the_luckforest/status/2136038606888481261
    title: "Luckforest (@the_luckforest) on X — Watch 25 details that make your UX/UI look and feel a little less generic"
    author: human:the_luckforest
    x-ua-post-id: "2136038606888481261"
    x-ua-published-at: 2026-12-24T09:57:44.000Z
    x-ua-author-id: "1825395814463868928"
    x-ua-conversation-id: "2136038606888481261"
x-ua-id: the-luckforest-ui-details-ai-skips
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Luckforest (@the_luckforest)
  handle: the_luckforest
  x_user_id: "1825395814463868928"
  actor: human:the_luckforest
x-ua-posted-at: 2026-12-24T09:57:44.000Z
x-ua-posted-at-basis: x-2136038606888481261
x-ua-latest-source-at: 2026-12-24T09:57:44.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: "AI-generated interfaces look generically assembled because models omit perceptual and motor-control guardrails humans expect: hover submenus collapse on diagonal cursor travel, destructive clicks fire without friction, nested equal radii bulge at the corners, and live counters jitter horizontally."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/the-luckforest-ui-details-ai-skips.png
  alt: Dithered blue ink drafting study pairing nested concentric rounded-corner arcs with a menu box and a pink-highlighted triangular hover-corridor wedge extending toward a submenu.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2136038606888481261
    posted-at: 2026-12-24T09:57:44.000Z
    recorded-at: 2026-12-30
    author: human:the_luckforest
    why: Concrete before-and-after UI craft guardrails (safe triangle, asymmetric hold-to-delete, concentric radii, tabular-nums) that remove the telltale AI-generated feel.
---

# UI micro-details AI skips by default

## Why it works

LLMs ship structurally valid UI that still feels subtly generic and clumsy because they omit the physical and perceptual guardrails humans expect: hover submenus collapse when you move diagonally, destructive clicks fire without friction, nested rounded corners pinch visually, and live counters jitter horizontally as digits change width. Encoding these concrete micro-rules directly into UI components and design-system skills eliminates the telltale "AI-generated UI" feel.

## Key details

- **Safe triangle for submenus**: Compute a triangular grace corridor between the cursor's entry point and the submenu's top/bottom corners so diagonal pointer travel toward the submenu never accidentally triggers adjacent sibling rows and closes the menu.
- **Asymmetric hold-to-delete**: Replace modal confirmation dialogs on fast workflows with a press-and-hold progress fill that takes ~2s to complete but drains rapidly (~0.2s) if released early, giving clear tactile safety without interrupting flow.
- **Concentric corners**: Never reuse the same `border-radius` on a parent container and its padded child. Match optical curvature with `outerRadius = innerRadius + padding` (for example, `88px = 48px + 40px`) so the gap stays uniform around the bend instead of bloating at the 45-degree diagonal.
- **Tabular numerals for live numbers**: Apply `font-variant-numeric: tabular-nums` to timers, prices, and animated counters so changing digits keep fixed advance widths and never shake surrounding layout.

## How to apply

Add these four checks to your UI craft review skill and component primitives: enforce `outerRadius = innerRadius + padding` via CSS variables on nested cards and modals, default numeric readouts to `tabular-nums`, use pointer-corridor safe triangles on nested flyout menus, and reach for asymmetric hold-to-confirm on reversible-until-completed destructive buttons.
