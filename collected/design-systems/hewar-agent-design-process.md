---
type: Collected Advice
title: "Hewar: A 13-step agent design process that replaces Figma handoffs"
description: "Hewar designs with one lead agent that fans work out to others:
  map the product, decide what each screen is for, borrow proven patterns
  through the Mobbin MCP, explore 10-20 distinct versions on a prototype page,
  then polish, design every state, stress-test with worst-case data, and move
  approved components into a shared package engineers wire to real data."
resource: https://x.com/hewarsaber/status/2137597329800593723
tags:
  - design-process
  - prototyping
  - variations
  - mobbin-mcp
  - lint-rules
  - empty-states
  - break-ui
  - shared-components
  - multi-agent
status: stable
sources:
  - id: x-2137597329800593723
    resource: https://x.com/hewarsaber/status/2137597329800593723
    title: Hewar (@hewarsaber) on X
    author: human:hewarsaber
    x-ua-post-id: "2137597329800593723"
    x-ua-published-at: 2026-12-28T17:11:32.000Z
    x-ua-author-id: "1727654155680968704"
    x-ua-conversation-id: "2137597329800593723"
  - id: x-2137599712412787015
    resource: https://x.com/hewarsaber/status/2137599712412787015
    title: Hewar (@hewarsaber) on X
    author: human:hewarsaber
    x-ua-post-id: "2137599712412787015"
    x-ua-published-at: 2026-12-28T17:21:00.000Z
    x-ua-author-id: "1727654155680968704"
    x-ua-conversation-id: "2137597329800593723"
x-ua-id: hewar-agent-design-process
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: Hewar (@hewarsaber)
  handle: hewarsaber
  x_user_id: "1727654155680968704"
  actor: human:hewarsaber
x-ua-posted-at: 2026-12-28T17:11:32.000Z
x-ua-posted-at-basis: x-2137597329800593723
x-ua-latest-source-at: 2026-12-28T17:21:00.000Z
x-ua-saved-at: 2026-12-29
x-ua-apply-to:
  - code
  - skills
  - plan-files
x-ua-why:
  summary: "Hewar designs with one lead agent that fans work out to others: map
    the product, decide what each screen is for, borrow proven patterns through
    the Mobbin MCP, explore 10-20 distinct versions on a prototype page, then
    polish, design every state, stress-test with worst-case data, and move
    approved components into a shared package engineers wire to real data."
  section: Why
x-ua-thumbnail:
  resource: /assets/thumbnails/hewar-agent-design-process.png
  alt: Dithered fan of blue screen mockups feeding a pink machine that outputs
    crumpled paper.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2137597329800593723
    posted-at: 2026-12-28T17:11:32.000Z
    recorded-at: 2026-12-29
    author: human:hewarsaber
    why: "Hewar designs with one lead agent that fans work out to others: map the
      product, decide what each screen is for, borrow proven patterns through
      the Mobbin MCP, explore 10-20 distinct versions on a prototype page, then
      polish, design every state, stress-test with worst-case data, and move
      approved components into a shared package engineers wire to real data."
x-ua-relations:
  - type: see_also
    id: emil-kowalski-composable-ui-skills
    path: /hooks-and-skills/emil-kowalski-composable-ui-skills.md
    note: Hewar uses Emil's /break-ui skill for step 9
  - type: see_also
    id: agent-native-ds-compliance-blueprint
    path: /design-systems/agent-native-ds-compliance-blueprint.md
    note: Lint rules and a shared component package as design-system guardrails for
      agents
---

# Hewar: A 13-step agent design process that replaces Figma handoffs

Sources:

- [My entire design process (13 steps)](https://x.com/hewarsaber/status/2137597329800593723) — Hewar's X Article, Dec 28, 2026
- [Hewar (@hewarsaber) on X: "Figma handoffs are dead"](https://x.com/hewarsaber/status/2137599712412787015) — Dec 28, 2026, summary post

## Why

**One lead agent, many helpers:** one agent keeps the context while Hewar works on several parts of a screen at once, with less waiting.

**Design system, skills, and lint rules up front:** without a design system, each agent picks its own colors and sizes and he ends up fixing colors instead of designing. Skills mean he explains how to design and add a component only once. Agents still ignore instructions, so lint rules make an off-system color an error the agent fixes before he sees it.

**Question every element:** AI fills screens with numbers, text, and big elements and produces clutter with no hierarchy, so he decides what each screen is for and removes, moves, or adds elements, preferring patterns users already know.

**Mobbin MCP instead of more random versions:** prompting for more variations never solved hard UX problems. Someone has usually solved the same problem, so agents look up real app screens and implement from there.

**10-20 distinct versions:** like wireframing, the value is in structure decided before polish. Asking for distinct versions avoids one idea with small tweaks, and a lead agent hands out ideas so helpers don't duplicate. He then deletes rejected versions so no agent later treats one as part of the design system.

**Every state, then break it:** new users see empty or loading screens first and decide then whether to pay. Real data is messy, so he runs worst-case data (Emil Kowalski's /break-ui) before shipping.

**Responsive and motion last:** making a screen responsive before it is locked means redoing it after every change. Motion goes only where users lose track of what changed, never on frequent actions.

**Ship components, not files:** approved components move into one shared package used by both prototype and product, so engineers wire real data instead of rebuilding from Figma, and a fix to a component updates every screen.

*Inference, not stated outright:* the prototype page as a sandbox keeps agent mess away from the product, which is why nothing moves over until he approves it.

## Core Takeaway

Use agents for the volume (mapping, variations, states, stress tests, cleanup) and keep the designer as creative director who decides structure, picks, and polishes, with a design system and lint rules as hard guardrails.

## Technical Details / Code

**Setup:** one lead agent delegating to background agents; numbered links to every version for side-by-side review in the browser; parallel screens on separate branches; a small design system; skills for "design a new component" and "add it to the design system"; lint rules that reject off-system values; a separate prototype page.

**The 13 steps:**

1. Map the product: agents read the code, click through a local copy, and draw a tree diagram of pages and features; combine with founder calls and competitor research into a new map and redesign order.
2. Decide what each screen is for: question every element; use familiar patterns (for example saved filter views).
3. Don't reinvent the wheel: Mobbin MCP for how other apps solved it, or reuse patterns already in your product.
4. Set the visual direction (creative direction; a separate article).
5. Explore 10-20 distinct versions: vary layout, order, and data display; spread across agents; include competitor-inspired versions.
6. Pick the best: funnel, mix and match, then delete unused versions.
7. Polish: screenshot the off detail and prompt a fix; helpers take feedback in parallel.
8. Design every state: loading, empty, error, hover, focus, disabled. One approved empty state sets the pattern for all. A good empty state gives a next action (for example a dashed "add competitor" row).
9. Try to break it: Emil Kowalski's /break-ui with longest names, biggest numbers, too many items; the agent circles each problem in red and numbers the fixes.
10. Make it responsive (and dark mode) only after the screen is locked.
11. Add motion where users lose track of changes (for example rows sliding into place after sorting); never on frequent actions.
12. Get feedback via a clickable prototype link; an agent transcribes and annotates client video feedback into a fix list.
13. Ship it: clean up invented colors or duplicate buttons, move components into the shared package, attach before/after images to every PR.

## Caveats / Gotchas

- Written by an agency founder and includes promotion for his studio.
- The main screen alone took two days and hundreds of messages, and polish has not gotten much faster.
- Running parallel screens on separate branches can fragment your attention.

## How to Apply

- **Code:** Add lint rules that fail on off-system tokens, and keep a shared component package that both prototypes and product import.
- **Skills:** Write one skill for designing a new component and one for promoting it into the design system; add a variation skill that demands distinct layouts.
- **Plan files:** Sequence UI work as structure, variations, pick, polish, states, stress test, responsive, motion, then ship, and delete rejected variants.
