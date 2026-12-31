---
type: Collected Advice
title: "systomic: Turn design system component contracts into Oxlint and Stylelint rules"
description: Design systems drift one call site at a time; systomic lets components declare usage contracts in comments and enforces them via Oxlint and Stylelint across Tailwind, inline styles, StyleX, and stylesheets.
resource: https://systomic.dev
tags:
  - design-systems
  - oxlint
  - stylelint
  - linting
  - compliance
  - agent-native-ds
status: stable
sources:
  - id: x-2129943822071111845
    resource: https://x.com/n___vc/status/2129943822071111845
    title: nick (@n___vc) on X
    author: human:n___vc
    x-ua-post-id: "2129943822071111845"
    x-ua-published-at: 2026-12-07T14:19:14.000Z
    x-ua-author-id: "129433615"
    x-ua-conversation-id: "2129943822071111845"
  - id: systomic-site
    resource: https://systomic.dev
    title: systomic — Design system lint rules for Oxlint and Stylelint
    author: human:n___vc
    x-ua-published-at: 2026-12-07
x-ua-id: systomic-design-system-lint-rules
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: nick (@n___vc)
  handle: n___vc
  x_user_id: "129433615"
  actor: human:n___vc
x-ua-posted-at: 2026-12-07T14:19:14.000Z
x-ua-posted-at-basis: x-2129943822071111845
x-ua-latest-source-at: 2026-12-07T14:19:14.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - hooks
  - skills
  - plan-files
x-ua-why:
  summary: Design systems rarely break in one place—they drift one call site at a time; colocalizing component contracts as comments and enforcing them with Oxlint catches hardcoded spacing, missing dialog titles, and off-spec animations where code is written.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/systomic-design-system-lint-rules.png
  alt: Dithered blue ink drawing of a pink-highlighted metal machinist caliper gauge measuring uniform wooden blocks on a drafting grid, with one misaligned block set aside.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2129943822071111845
    posted-at: 2026-12-07T14:19:14.000Z
    recorded-at: 2026-12-30
    author: human:n___vc
    why: Design systems rarely break in one place—they drift one call site at a time; colocalizing component contracts as comments and enforcing them with Oxlint catches hardcoded spacing, missing dialog titles, and off-spec animations where code is written.
x-ua-relations:
  - type: see_also
    id: agent-native-ds-compliance-blueprint
    path: /design-systems/agent-native-ds-compliance-blueprint.md
    note: Complementary lint-enforced design system compliance approach for coding agents
---

# systomic: Turn design system component contracts into Oxlint and Stylelint rules

Sources:

- [nick (@n___vc) on X](https://x.com/n___vc/status/2129943822071111845) — Dec 7, 2026
- [systomic.dev](https://systomic.dev) (agent docs at `https://systomic.dev/llms.txt`)

## Why it works

**Catch drift at the call site, not in design review.** Design systems rarely fail all at once; they erode one call site at a time—a hardcoded padding here, a dialog without a title there, a dropdown that scales in from its center. Turning component usage contracts, animation duration limits, scale tokens, and keyboard-only focus rings into fast Oxlint + Stylelint rules enforces the system deterministically for both humans and coding agents.

**Colocalized component contracts.** Instead of maintaining separate lint rule code for every component, components declare their contract in a comment right on the component definition, and systomic checks every call site against it across Tailwind, inline styles, StyleX, and CSS stylesheets. As nick noted in replies, this goes further than lightweight utility linters like `shadcn/lint` by enforcing full component-level harnesses.

## Setup & Configuration Notes

- **Install:** `pnpm add -D systomic oxlint` (plus Stylelint companion for `.css`/`.scss`).
- **Configuration matters:** With wrong `settings.systomic.alias`, `packages`, or `stylesheets`, rules silently miss components and classes. Point `packages` only at design-system packages (not huge icon libraries) so parsing stays fast.
- **Rollout:** Start with `recommended.json` (optionally `suggestions.json` as warnings) and use `warn` severity initially so CI doesn't break while cleaning up legacy call sites.
- **Agent-friendly docs:** Every page on `systomic.dev` is served as Markdown at `<url>.md` and indexed in `/llms.txt`.

## How to Apply

- **Code / Hooks:** Run Oxlint with `systomic` in pre-commit or agent post-edit hooks so agents get immediate, deterministic feedback on design-system violations.
- **Plan files:** Compare alongside [Agent-native DS compliance blueprint](/design-systems/agent-native-ds-compliance-blueprint.md) when designing your company's founding design-system lint harness.
