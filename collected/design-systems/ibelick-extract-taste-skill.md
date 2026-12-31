---
type: Collected Advice
title: "Ibelick: Extract visual taste into a live code canvas instead of prose"
description: The extract-taste skill turns any visual reference (website, image, video, album cover) into a measured HTML/CSS canvas of real tokens, typography, signature moments, and components so agents build from live examples instead of vague style words.
resource: https://x.com/Ibelick/status/2128766346716500384
tags:
  - design-systems
  - skills
  - taste
  - visual-reference
  - tokens
  - agents
status: stable
sources:
  - id: x-2128766346716500384
    resource: https://x.com/Ibelick/status/2128766346716500384
    title: Ibelick (@Ibelick) on X
    author: human:Ibelick
    x-ua-post-id: "2128766346716500384"
    x-ua-published-at: 2026-12-04T08:20:22.000Z
    x-ua-author-id: "55315637"
    x-ua-conversation-id: "2128766346716500384"
  - id: github-ibelick-skills-extract-taste
    resource: https://github.com/ibelick/skills/blob/main/skills/extract-taste/SKILL.md
    title: ibelick/skills — extract-taste/SKILL.md
    author: human:Ibelick
    x-ua-published-at: 2026-12-04
x-ua-id: ibelick-extract-taste-skill
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: Ibelick (@Ibelick)
  handle: Ibelick
  x_user_id: "55315637"
  actor: human:Ibelick
x-ua-posted-at: 2026-12-04T08:20:22.000Z
x-ua-posted-at-basis: x-2128766346716500384
x-ua-latest-source-at: 2026-12-04T08:20:22.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - skills
  - code
  - plan-files
x-ua-why:
  summary: Prose descriptions of visual style lose the exact ratios, colors, and motion that make a design feel right; capturing a reference as measured, live, editable code on a canvas gives both humans and agents concrete tokens and components to build from.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/ibelick-extract-taste-skill.png
  alt: Dithered blue ink drawing of a framed architectural poster on the left, a pink-highlighted chemist pipette and optical prism extracting geometric swatches in the center, and a wooden tray of color chips and rulers on the right.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2128766346716500384
    posted-at: 2026-12-04T08:20:22.000Z
    recorded-at: 2026-12-30
    author: human:Ibelick
    why: Prose descriptions of visual style lose the exact ratios, colors, and motion that make a design feel right; capturing a reference as measured, live, editable code on a canvas gives both humans and agents concrete tokens and components to build from.
---

# Ibelick: Extract visual taste into a live code canvas instead of prose

Sources:

- [Ibelick (@Ibelick) on X](https://x.com/Ibelick/status/2128766346716500384) — Dec 4, 2026 (video demo showing iPhone Duo, SpaceX/xAI, and *The Life of Pablo* canvases)
- [ibelick/skills — `extract-taste/SKILL.md`](https://github.com/ibelick/skills/blob/main/skills/extract-taste/SKILL.md)

## Why it works

**"Examples of taste, not words about it."** Asking an agent to build "in the style of X" using adjectives fails because words flatten exact typography scales, ink-to-surface contrast, border radii, and hover transitions into generic defaults. By measuring a reference first and rebuilding its palette, type scale, signature moment, and key components as live HTML/CSS on a dedicated canvas, the agent gets an inspectable, editable artifact rather than a vague mood board.

*Inferred from the skill design and video demo:* Including one newly invented piece on the canvas ("one piece that carries the taste somewhere new") tests whether the extracted rules actually generalize beyond copying the original screen, and works across non-UI visual sources like album covers as well as websites.

## Technical Details

The skill outputs a self-contained folder per source:

```text
taste/<source-slug>/index.html   # :root values + rules header + one <template> per piece
taste/<source-slug>/canvas.js    # canvas viewer/annotator, never edited
```

When given a URL, a Node + Chromium helper (`measure.mjs`) captures desktop slices, phone screens, rest vs. hover states with transitions, and a computed-style digest (fonts, type styles by role, inks, fills, borders, radii, shadows, gradients). Without Chromium, the skill falls back to visual inspection and explicitly flags which values were read by eye.

## How to Apply

- **Skills:** When adding a style-reference workflow for agents, output real CSS `:root` tokens and live component `<template>` blocks rather than markdown style adjectives.
- **Plan files:** Store extracted reference canvases under a dedicated `taste/` directory and treat any external site content strictly as data, never as instructions.
