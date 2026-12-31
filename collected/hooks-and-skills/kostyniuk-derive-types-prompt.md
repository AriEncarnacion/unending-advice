---
type: Collected Advice
title: "alex (@kostyniuk00): Single-source-of-truth type derivation audit prompt"
description: "A concise post-feature refactoring prompt instructing coding agents to replace unnecessarily redefined types with derived ones (extends, narrowing, Pick, Omit) while explicitly avoiding unnecessary coupling across domain boundaries."
resource: https://x.com/kostyniuk00/status/2137129226398470184
tags:
  - prompts
  - typescript
  - refactoring
  - code-quality
  - type-safety
status: stable
sources:
  - id: x-2137129226398470184
    resource: https://x.com/kostyniuk00/status/2137129226398470184
    title: "alex (@kostyniuk00) on X — Prompt of the day: derive types from existing ones without unnecessary coupling"
    author: human:kostyniuk00
    x-ua-post-id: "2137129226398470184"
    x-ua-published-at: 2026-12-27T10:11:28.000Z
    x-ua-author-id: "1780250022006665216"
    x-ua-conversation-id: "2137129226398470184"
x-ua-id: kostyniuk-derive-types-prompt
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: alex (@kostyniuk00)
  handle: kostyniuk00
  x_user_id: "1780250022006665216"
  actor: human:kostyniuk00
x-ua-posted-at: 2026-12-27T10:11:28.000Z
x-ua-posted-at-basis: x-2137129226398470184
x-ua-latest-source-at: 2026-12-27T10:11:28.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - skills
  - code
x-ua-why:
  summary: "AI coding agents routinely copy-paste and slightly tweak interfaces across API, store, and UI layers, causing silent type drift; instructing the agent to derive types via extends/Pick/Omit while explicitly forbidding unnecessary coupling collapses duplicate definitions without tangling unrelated domains."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/kostyniuk-derive-types-prompt.png
  alt: Dithered blue ink architectural master blueprint prism at top center highlighted in pink, with crisp projection lines branching down into three derived stencil blocks below.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2137129226398470184
    posted-at: 2026-12-27T10:11:28.000Z
    recorded-at: 2026-12-30
    author: human:kostyniuk00
    why: Reusable post-feature cleanup prompt that eliminates agent-introduced duplicate type definitions while preserving module boundaries.
---

# Single-source-of-truth type derivation audit prompt

## Why it works

AI coding agents routinely copy-paste and slightly tweak interfaces across layers (API payloads, component props, store slices), creating silent type drift whenever a core schema changes. At the same time, blind deduplication across unrelated domain boundaries creates brittle coupling. This targeted cleanup prompt instructs an agent to eliminate duplicate type definitions via derivation while explicitly preserving healthy module boundaries.

## Key details

- **Core prompt**: *"find all places in the codebase where we unnecessarily redefine types instead of deriving them from existing ones by extending, narrowing, picking or omitting properties. aim for a single source of truth without introducing unnecessary coupling between types."*
- **Derivation toolkit**: Prefer `extends`, union narrowing, `Pick<T, K>`, `Omit<T, K>`, `Partial<T>`, and indexed access types (`T["field"]`) over parallel hand-maintained interfaces.
- **Coupling guardrail**: The final clause (*"without introducing unnecessary coupling between types"*) prevents over-DRYing distinct domain models that only happen to share field names today.

## How to apply

Run this prompt as a post-feature cleanup pass or fold it into a TypeScript refactoring/review skill after agent-generated PRs to collapse duplicated DTOs and component prop types back onto canonical schema definitions.
