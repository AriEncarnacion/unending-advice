---
type: Personal Perspective
title: Design-system foundations agents can follow
description: Draft comparison of Serval, Emil, Diego, and the agent-native
  compliance blueprint on how a design system should constrain coding agents,
  with a tentative question about defaults versus progressive CSS recipes.
tags:
  - design-systems
  - tokens
  - surfaces
  - oklch
  - agents
  - skills
status: draft
sources:
  - id: serval-design-system-foundations
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/design-systems/serval-design-system-foundations.md
    title: Serval design system foundations for coding agents
  - id: emil-kowalski-composable-ui-skills
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
    title: Composable UI skills, doctor audits, and disposable tools
  - id: diegohaz-oklch-tactile-buttons
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/ui-craft/diegohaz-oklch-tactile-buttons.md
    title: Single-token OKLCH tactile CSS buttons
  - id: diegohaz-pure-css-squircles
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/ui-craft/diegohaz-pure-css-squircles.md
    title: Pure CSS squircles with compensated border-radius
  - id: agent-native-ds-compliance-blueprint
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/design-systems/agent-native-ds-compliance-blueprint.md
    title: Agent-native design system compliance blueprint
x-ua-id: agent-design-system-foundations
x-ua-entry-kind: personal-perspective
x-ua-category: design-systems
x-ua-author:
  display: Kawaruuu (me)
  handle: Kawaruuu3
  actor: human:Kawaruuu3
x-ua-created-at: 2026-12-28
x-ua-updated-at: 2026-12-28
x-ua-apply-to:
  - code
  - skills
  - hooks
  - plan-files
x-ua-draws-from:
  - id: serval-design-system-foundations
    note: Four surface roles, four deterministic rules, /become-designer, and Theme
      Lab as the preview surface.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/design-systems/serval-design-system-foundations.md
  - id: emil-kowalski-composable-ui-skills
    note: Encode taste into tokens, component metadata, and a linter; keep a
      /surfaces skill; treat Theme Lab as a disposable preview tool.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
  - id: diegohaz-oklch-tactile-buttons
    note: Single-token OKLCH buttons with relative-color derivatives, inset
      lighting, and a documented press contract.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/ui-craft/diegohaz-oklch-tactile-buttons.md
  - id: diegohaz-pure-css-squircles
    note: Progressive-enhancement squircles with compensated radius, plus the
      concentric-radius caveat against making them a system default.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/ui-craft/diegohaz-pure-css-squircles.md
  - id: agent-native-ds-compliance-blueprint
    note: "Four enforcement layers: discovery, deterministic static checks, agent
      hooks, and CI visual or DOM contracts."
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/design-systems/agent-native-ds-compliance-blueprint.md
x-ua-positions:
  - source: serval-design-system-foundations
    stance: Agents drifted because the codebase offered several valid ways to solve
      the same UI problem. Collapse tokens into page, inset, card, and float,
      then compute borders, contrast, hover/press washes, and elevation from
      four deterministic rules. /become-designer forces the agent to pick a
      component and surface role before it writes fill, edge, or shadow. Theme
      Lab is the disposable preview surface.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/design-systems/serval-design-system-foundations.md
  - source: emil-kowalski-composable-ui-skills
    stance: Encode design-system taste into tokens, component metadata such as
      whenNotToUse, limits, and aliases, and a linter that catches raw hex,
      one-off spacing, and duplicate primary buttons. Keep a narrow /surfaces
      skill. Build small disposable preview tools; Theme Lab is useful because
      it previews tokens.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
  - source: diegohaz-oklch-tactile-buttons
    stance: Drive every highlight, shadow, and gradient from one --color using OKLCH
      relative colors. Skip standard borders. Use dual inset shadows at rest,
      then invert the lighting and squish from the bottom on press. Skills
      should forbid one-off hex hover colors on filled buttons and require OKLCH
      relative derivatives from a single token.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/ui-craft/diegohaz-oklch-tactile-buttons.md
  - source: diegohaz-pure-css-squircles
    stance: "corner-shape: squircle changes the curve inside the existing
      border-radius box, so compensate border-radius and wrap the enhancement in
      @supports. Nested squircles need a separate concentric-radius recipe.
      Diego noted he is not shipping this in Ariakit because concentric border
      radii do not align cleanly with squircles. Treat corner-shape as
      progressive enhancement."
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/ui-craft/diegohaz-pure-css-squircles.md
  - source: agent-native-ds-compliance-blueprint
    stance: Agents guess unless the design system is discoverable, checkable, and
      enforced in the loop. Use discovery, deterministic static checks with no
      LLM in the check, agent loop hooks, and CI visual or DOM contracts. Keep
      AGENTS.md a short router. Hooks are a safety net after docs and ds check,
      not a substitute for them.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/design-systems/agent-native-ds-compliance-blueprint.md
x-ua-tensions:
  - Serval wants system-wide deterministic surface roles and rules. Diego's
    squircle recipe is progressive enhancement with browser-support limits, and
    he is not shipping squircles in Ariakit because concentric radii do not
    align cleanly.
  - Diego's tactile buttons derive lighting from one --color and skip standard
    borders. Serval computes borders from OKLCH lightness steps between page and
    float, and uses RGB ink-blending for hover and press instead of ad-hoc
    grays.
  - Emil encodes taste in tokens, metadata, a linter, and a narrow /surfaces
    skill. The compliance blueprint adds discovery, ds check, hooks, and CI
    visual contracts as enforcement layers around whatever the system defines.
x-ua-thumbnail:
  resource: /assets/thumbnails/agent-design-system-foundations.png
  alt: Dithered spirit level and book above stacked pink token trays.
x-ua-version: 1
---

# Design-system foundations agents can follow

> Starting draft proposed by the assistant for the owner to edit. This is not an adopted opinion. Sources are summarized from the collected entries only.

## Sources and positions

- [`serval-design-system-foundations`](../collected/design-systems/serval-design-system-foundations.md): Mixing Tailwind, Catalyst, shadcn/ui, and custom tokens gave agents multiple valid patterns, so they imitated whichever legacy file they landed on. Four roles: `page`, `inset`, `card`, `float`. Four rules: OKLCH lightness steps for borders, a contrast solver, RGB ink-blending for hover/press, and five-layer elevation. `/become-designer` requires component plus role first, bans double edges, and checks rest and hover in light and dark mode.
- [`emil-kowalski-composable-ui-skills`](../collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md): Related practice from the same body of work includes tokens, component metadata, and a linter. `/surfaces` is one of the narrow skills. Theme Lab is cited as a disposable preview tool.
- [`diegohaz-oklch-tactile-buttons`](../collected/ui-craft/diegohaz-oklch-tactile-buttons.md): One fill token per button intent, rest vs press lighting, and a 40px to 38.8px bottom-anchored squish as the press contract. Relative color syntax needs a fallback solid color. Keep `:focus-visible` outlines independent of the inset-shadow lighting.
- [`diegohaz-pure-css-squircles`](../collected/ui-craft/diegohaz-pure-css-squircles.md): Compensate radius whenever setting `corner-shape: squircle` or `superellipse()`. Skip squircles on nested concentric corners unless a dedicated recipe exists. Unsupported browsers keep the original round `border-radius`.
- [`agent-native-ds-compliance-blueprint`](../collected/design-systems/agent-native-ds-compliance-blueprint.md): Discovery through `llms.txt`, a short router `AGENTS.md`, and component/token lookup. Static enforcement through AST lint, Stylelint strict values, and TypeScript contracts wrapped in `ds check`. Hooks block banned tokens and legacy imports. CI checks light/dark rest and hover, a11y, keyboard nav, and empty states.

## Agreements

- Agents need a constrained system. Serval says multiple valid patterns caused drift. The compliance blueprint says agents guess unless the system is discoverable, checkable, and enforced. Emil's linter catches raw hex and one-off spacing.
- Color and surface decisions should come from tokens or roles, not one-off hex values. Diego's button skill forbids one-off hex hover colors. Serval bans ad-hoc hover grays. The blueprint's hooks block raw hex/px.
- Rest and hover, and often light and dark, need to be checked. Serval's `/become-designer` requires that check. The blueprint's CI layer includes light/dark rest and hover states.

## Tensions

- System default vs progressive enhancement: Serval presents four roles and four rules as the theming contract. Diego presents squircles as `@supports` enhancement and records a concentric-radius reason not to make them an Ariakit default.
- Border and hover recipes differ: Diego's tactile buttons skip standard borders and derive lighting from one `--color`. Serval starts a border two lightness steps above its own surface and mixes a single ink into the surface for hover and press.
- Foundations vs enforcement: Emil and Serval describe the system an agent should follow. The compliance blueprint describes the discovery, lint, hook, and CI layers that keep the agent inside that system.

## Tentative stance

Proposal, not a decision: should agent UI work in this repo start from Serval-style surface roles and deterministic rules, use Emil's narrow `/surfaces` skill plus a linter, and treat Diego's CSS recipes as documented techniques with caveats rather than automatic system defaults? And should the compliance blueprint's four layers be the enforcement plan around whichever foundations you adopt?

## Open questions for the owner

- Do you want Serval's four surface roles as the default theming contract, or only as one collected approach among others?
- Should Diego's squircle and tactile-button recipes stay opt-in techniques until concentric-radius and browser-support questions are settled?
