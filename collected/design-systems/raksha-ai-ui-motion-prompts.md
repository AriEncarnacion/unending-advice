---
type: Collected Advice
title: "Raksha T: North Star screens, first-principles prompting, and wireframe-first motion"
description: Get cleaner AI UI and motion by hand-crafting one North Star screen per project so Claude extracts alignment rules, prompting "from first principles" to prevent literal copying, simulating complex motion in wireframes first, and exploring components before full screens.
resource: https://x.com/rakshaa_t/status/2130650764616114340
tags:
  - prompting
  - ui-craft
  - motion
  - design-systems
  - figma-mcp
  - claude-code
status: stable
sources:
  - id: x-2130650764616114340
    resource: https://x.com/rakshaa_t/status/2130650764616114340
    title: Raksha T (@rakshaa_t) on X (thread)
    author: human:rakshaa_t
    x-ua-post-id: "2130650764616114340"
    x-ua-published-at: 2026-12-09T13:08:22.000Z
    x-ua-author-id: "1799089847920922624"
    x-ua-conversation-id: "2130650764616114340"
  - id: x-2130650922711994645
    resource: https://x.com/rakshaa_t/status/2130650922711994645
    title: Raksha T — North Star screen rule extraction
    author: human:rakshaa_t
    x-ua-post-id: "2130650922711994645"
    x-ua-published-at: 2026-12-09T13:09:00.000Z
    x-ua-author-id: "1799089847920922624"
    x-ua-conversation-id: "2130650764616114340"
  - id: x-2130653216622973026
    resource: https://x.com/rakshaa_t/status/2130653216622973026
    title: Raksha T — Wireframe simulation before styling complex motion
    author: human:rakshaa_t
    x-ua-post-id: "2130653216622973026"
    x-ua-published-at: 2026-12-09T13:18:07.000Z
    x-ua-author-id: "1799089847920922624"
    x-ua-conversation-id: "2130650764616114340"
x-ua-id: raksha-ai-ui-motion-prompts
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: Raksha T (@rakshaa_t)
  handle: rakshaa_t
  x_user_id: "1799089847920922624"
  actor: human:rakshaa_t
x-ua-posted-at: 2026-12-09T13:08:22.000Z
x-ua-posted-at-basis: x-2130650764616114340
x-ua-latest-source-at: 2026-12-09T14:23:12.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - skills
  - plan-files
  - code
x-ua-why:
  summary: Models struggle to generalize alignment across projects, copy references too literally, and waste tokens when styling and animating simultaneously; separating a handmade North Star screen, first-principles prompting, wireframe-only motion, and component-first exploration keeps quality high and token cost low.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/raksha-ai-ui-motion-prompts.png
  alt: Dithered blue ink drawing of a wireframe cube, brass metronome pendulum, drafting blueprint card, and a pink-highlighted brass North Star compass rose on the right.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2130650764616114340
    posted-at: 2026-12-09T13:08:22.000Z
    recorded-at: 2026-12-30
    author: human:rakshaa_t
    why: Models struggle to generalize alignment across projects, copy references too literally, and waste tokens when styling and animating simultaneously; separating a handmade North Star screen, first-principles prompting, wireframe-only motion, and component-first exploration keeps quality high and token cost low.
---

# Raksha T: North Star screens, first-principles prompting, and wireframe-first motion

Sources:

- [Raksha T (@rakshaa_t) thread on X](https://x.com/rakshaa_t/status/2130650764616114340) — Dec 9, 2026 (10-part design workflow thread)

## Why it works

**Models don't transfer alignment across projects from one old example.** Raksha found that Claude still gets layout alignment wrong when reusing a single example across projects because layouts vary. Hand-designing one **North Star screen** in Figma for each new project, having Claude extract the explicit rules for approval, and then applying those approved rules across all other screens anchors visual consistency (with human double-checking).

**Separate interaction feel from visual polish.** For complex animations (like a drum-to-dock transition), styling and motion at the same time muddies both. Starting with a zero-effort wireframe simulation lets you dial in physics and interaction feel cheaply, then carry the exact animation rules onto real components.

**Avoid literal copying and token burn.** Prompting with **"from first principles"** stops Claude from copying reference screenshots too literally—even when rebuilding purchased reference components (like MetalForge) whose underlying interaction math is already solved. Exploring individual components before full screens also saves substantial time and tokens.

## Workflow & Toolkit

1. **Research board:** Gather references via Mobbin, 60fps, and ScreensDesign plugins, then consolidate onto one board with Raphael Salaja's `/gather` skill.
2. **Per-project North Star:** Handmade in Figma → Claude extracts rules via Figma MCP → human approves → apply to remaining screens.
3. **Personal anti-slop DNA skill:** Maintain a personal markdown skill encoding recurring anti-AI-slop rules.
4. **Wireframe motion first:** Validate complex motion in bare wireframes before applying visual design.
5. **Components before screens:** Iterate on component primitives first to keep context small and token spend low.
6. **Figma code layers as visual source of truth:** Prototype as Figma code layers (via Figma MCP) rather than a folder of standalone HTML files, plus tools like DialKit and Agentation as needed.

## How to Apply

- **Skills:** Add a "wireframe first for complex motion" and "components before full screens" rule to UI engineering skills.
- **Plan files:** Budget one handmade North Star screen at the start of every new product surface so agents derive alignment rules from a concrete target.
