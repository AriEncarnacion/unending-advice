---
type: Collected Advice
title: "birep: LLM UI smells and the motivated-move rule"
description: LLMs emit decorative UI slop because of distributional convergence, RLHF flamboyance bias, and prompt context leakage; eliminate it by cutting every visual element that does not orient the user, show state, or guide an action.
resource: https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb
tags:
  - ui-craft
  - anti-slop
  - design-systems
  - prompting
  - visual-restraint
status: stable
sources:
  - id: gist-birep-llm-ui-smells
    resource: https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb
    title: LLM UI Smells & How to Avoid Them
    author: human:birep
    x-ua-author-name: birep
    x-ua-published-at: 2026-10-18T00:51:35Z
  - id: x-2129609420149809417
    resource: https://x.com/newsycombinator/status/2129609420149809417
    title: Hacker News Bot (@newsycombinator) on X
    author: human:newsycombinator
    x-ua-post-id: "2129609420149809417"
    x-ua-published-at: 2026-12-06T16:10:26.000Z
    x-ua-author-id: "14335498"
    x-ua-conversation-id: "2129609420149809417"
x-ua-id: birep-llm-ui-smells
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: birep (via @newsycombinator)
  handle: newsycombinator
  x_user_id: "14335498"
  actor: human:birep
x-ua-posted-at: 2026-12-06T16:10:26.000Z
x-ua-posted-at-basis: x-2129609420149809417
x-ua-latest-source-at: 2026-12-06T16:10:26.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - skills
  - code
  - plan-files
x-ua-why:
  summary: Models default to flashy, noisy UI because of training-set averages, RLHF rewards for high-effort-looking output, and prompt details leaking into copy; applying the cinema "motivated move" test strips out unmotivated flourishes.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/birep-llm-ui-smells.png
  alt: Dithered blue ink drawing of a tangled pile of ornate glass orbs and ribbons being pushed aside by a crisp pink-highlighted drafting triangle on the right.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2129609420149809417
    posted-at: 2026-12-06T16:10:26.000Z
    recorded-at: 2026-12-30
    author: human:birep
    why: Models default to flashy, noisy UI because of training-set averages, RLHF rewards for high-effort-looking output, and prompt details leaking into copy; applying the cinema "motivated move" test strips out unmotivated flourishes.
---

# birep: LLM UI smells and the motivated-move rule

Sources:

- [LLM UI Smells & How to Avoid Them](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb) — birep (public domain agent guide)
- [Hacker News Bot (@newsycombinator) on X](https://x.com/newsycombinator/status/2129609420149809417) — Dec 6, 2026

## Why it works

**Why LLMs emit UI slop.** Three root causes drive AI-generated interfaces toward visual noise:
1. **Distributional convergence:** Unconstrained next-token prediction lands on the statistical mean of 2019–2024 Tailwind/Dribbble pages (purple gradients, Inter, 3-column feature grids, rounded cards everywhere).
2. **The RLHF flamboyance trap:** Evaluators scoring outputs quickly reward interfaces that *look* high-effort and flashy at a glance over quiet, functional restraint.
3. **Context leakage:** Implementation details from the prompt bleed straight into user-facing copy (e.g., turning "run client-side" into a giant `100% Client-Side WebAssembly Processing` hero badge).

**The motivated-move rule.** Borrowed from cinema: never make an unmotivated camera move. Every border, badge, animation, and label must orient the user, communicate a real state change, or guide attention to a high-priority action. If it does none of those, cut it.

## The 8 UI Smells to Ban

1. **Monospace eyebrows & tactical furniture:** Uppercase tracked labels like `// 02 — CONFIGURATION MODULE` stamped above self-explanatory headings.
2. **Context leakage in copy & headers:** Architectural or prompt details printed as marketing badges.
3. **Pulsing badges & fake telemetry:** Animated green dots and "SYSTEM OPTIMAL" pills with no live state behind them.
4. **Generic purple / aurora monoculture:** Unmotivated glowing orbs, backdrop blur, and gradient borders.
5. **"Fingernail" cards & card inception:** Nesting rounded bordered cards inside cards instead of using whitespace and typography hierarchy.
6. **Emoji & icon over-decoration:** Putting an icon beside every list item or heading regardless of scannability.
7. **Performative marketing copy ("study-group slop"):** Breathless filler subheaders where plain labels belong.
8. **The second-order "tasteful AI" trap:** Over-correcting into a different cliché (e.g., generic brutalist monochrome with fake editorial serifs) without grounding choices in the actual product.

## How to Apply

- **Skills:** Embed the 8-smell ban list and the motivated-move test directly into UI-building agent skills.
- **Code:** Audit generated screens by deleting every eyebrow, card wrapper, and pulsing indicator that does not carry real state.
