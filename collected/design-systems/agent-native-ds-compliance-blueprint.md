---
type: Collected Advice
title: Agent-native design system compliance blueprint
description: "Four-layer architecture for forcing coding agents to comply with a
  design system: discovery, deterministic static enforcement (ds check), agent
  loop hooks, and CI visual/DOM contracts."
resource: https://designsystem.ny.gov/about/updates/nysds-mcp-server/
tags:
  - design-systems
  - agents
  - mcp
  - lint
  - hooks
  - ci
status: stable
sources:
  - id: nysds-mcp-server
    resource: https://designsystem.ny.gov/about/updates/nysds-mcp-server/
    title: NYS Design System MCP server
    author: team:nysds
    x-ua-published-at: 2026-11-11
  - id: samrose-me-blog-ds-harness
    resource: https://samrose.me/blog/ds-harness/
    title: ds-harness
    author: human:sam-rose
    x-ua-published-at: 2026-12-07
  - id: github-com-sam-b-rose-design-system-harness
    resource: https://github.com/sam-b-rose/design-system-harness
    title: sam-b-rose/design-system-harness
x-ua-id: agent-native-ds-compliance-blueprint
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: Synthesis (NYSDS, Sam Rose ds-harness, Storybook MCP, Figma Code Connect)
x-ua-posted-at: 2026-11-11
x-ua-posted-at-basis: nysds-mcp-server
x-ua-latest-source-at: 2026-12-07T00:00:00.000Z
x-ua-saved-at: 2026-12-25
x-ua-apply-to:
  - code
  - skills
  - hooks
  - plan-files
x-ua-why:
  summary: "Four-layer architecture for forcing coding agents to comply with a
    design system: discovery, deterministic static enforcement (ds check), agent
    loop hooks, and CI visual/DOM contracts."
  section: Core Takeaway
x-ua-thumbnail:
  resource: /assets/thumbnails/agent-native-ds-compliance-blueprint.png
  alt: Dithered drawing of a crumpled blueprint, a pink caliper, a crane hook, and
    a blue vise.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: nysds-mcp-server
    posted-at: 2026-11-11
    recorded-at: 2026-12-25
    author: Synthesis (NYSDS, Sam Rose ds-harness, Storybook MCP, Figma Code Connect)
    why: "Four-layer architecture for forcing coding agents to comply with a design
      system: discovery, deterministic static enforcement (ds check), agent loop
      hooks, and CI visual/DOM contracts."
x-ua-synthesis: true
---

# Agent-native design system compliance blueprint

Primary source: [NYS Design System MCP server](https://designsystem.ny.gov/about/updates/nysds-mcp-server/)

## Core Takeaway

Agents guess unless the design system is discoverable, checkable, and enforced in the loop. Use four layers: discovery, deterministic static checks, agent hooks, and CI visual/DOM contracts.

## Technical Details / Code

Notable references:

- NYS Design System MCP server: `custom-elements.json`, `find_components`, `validate_component_api`, `get_token_graph`, `NYSDS-GAPS.md`
- Sam Rose’s `ds-harness`: `llms.txt` with an explicit “Not exported” list, a <60-line router `AGENTS.md`, `ds` CLI + `ds check` ([blog](https://samrose.me/blog/ds-harness/), [repo](https://github.com/sam-b-rose/design-system-harness))
- Storybook MCP (`test-run`)
- Figma Code Connect in MCP
- Meta Astryx and Google Labs `design.md`

**Layer 1 — Discovery.** `llms.txt` with an explicit “Not exported” list, a <60-line router `AGENTS.md`, a single CLI/MCP lookup, hallucinated-name mappings (`Box` → `Stack`), and CI tests on the instructions themselves.

**Layer 2 — Deterministic static enforcement.** AST ESLint rules, Stylelint `declaration-strict-value`, and TypeScript component contracts wrapped in a single `ds check` command. No LLM in the check.

**Layer 3 — Agent loop hooks.** Claude Code / Cursor `PreToolUse`, `PostToolUse` / `afterFileEdit`, and a `Stop` hook with `loop_limit` to auto-block banned tokens, raw hex/px, legacy imports, and double borders.

**Layer 4 — CI and visual/DOM contracts.** Playwright verification of light/dark rest and hover states, a11y, keyboard nav, and empty states.

NYSDS recommended agent flow: `find_components` before building, `get_component` for the API, `validate_component_api` before saving, `get_token_graph` / `find_tokens` before any color or spacing value, and log uncovered needs in `NYSDS-GAPS.md`.

## Caveats / Gotchas

A long `AGENTS.md` gets skimmed. Keep it a router and put the rest in skills. Hand-written LLM docs drift; generate `llms.txt` from source. MCP is optional if a CLI already gives the same lookups. Hooks are a safety net after docs and `ds check`, not a substitute for them. Storybook or Playwright checks catch intent failures that static lint cannot, such as a missing empty state.

## How to Apply

- **Code:** Add `ds check` (or equivalent) that fails on unknown imports, raw hex/px, and missing labels.
- **Skills:** Teach the agent to look up components and tokens before writing UI.
- **Hooks:** Block banned tokens and legacy imports on edit; cap retry loops.
- **Plan files:** Specify all four layers, the “Not exported” list, and the CI visual matrix before building the component library.
