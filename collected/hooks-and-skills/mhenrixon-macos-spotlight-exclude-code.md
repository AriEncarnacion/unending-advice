---
type: Collected Advice
title: "Mikael Henriksson: Exclude ~/Code from macOS Spotlight when running continuous agents"
description: Continuous 24/7 coding agents trigger constant file churn that causes macOS Spotlight to burn massive CPU re-indexing; adding ~/Code to Spotlight's exclusion list immediately frees that CPU under heavy load.
resource: https://x.com/mhenrixon/status/2130361566247735634
tags:
  - macos
  - spotlight
  - claude-code
  - performance
  - local-infra
status: stable
sources:
  - id: x-2130361566247735634
    resource: https://x.com/mhenrixon/status/2130361566247735634
    title: Mikael Henriksson (@mhenrixon) on X
    author: human:mhenrixon
    x-ua-post-id: "2130361566247735634"
    x-ua-published-at: 2026-12-08T17:59:12.000Z
    x-ua-author-id: "1518667546370756609"
    x-ua-conversation-id: "2130361566247735634"
x-ua-id: mhenrixon-macos-spotlight-exclude-code
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: Mikael Henriksson (@mhenrixon)
  handle: mhenrixon
  x_user_id: "1518667546370756609"
  actor: human:mhenrixon
x-ua-posted-at: 2026-12-08T17:59:12.000Z
x-ua-posted-at-basis: x-2130361566247735634
x-ua-latest-source-at: 2026-12-08T17:59:12.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - plan-files
  - code
x-ua-why:
  summary: Multiple continuous coding agents create nonstop filesystem writes (builds, worktrees, node_modules, test artifacts), causing macOS Spotlight's mdworker to continuously re-index and starve CPU; excluding ~/Code stops the background contention.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/mhenrixon-macos-spotlight-exclude-code.png
  alt: Dithered blue ink drawing of a brass magnifying glass blocked by a pink-highlighted solid wooden divider wall, with a calm metal heatsink radiator and closed archive box on the right.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2130361566247735634
    posted-at: 2026-12-08T17:59:12.000Z
    recorded-at: 2026-12-30
    author: human:mhenrixon
    why: Multiple continuous coding agents create nonstop filesystem writes (builds, worktrees, node_modules, test artifacts), causing macOS Spotlight's mdworker to continuously re-index and starve CPU; excluding ~/Code stops the background contention.
---

# Mikael Henriksson: Exclude ~/Code from macOS Spotlight when running continuous agents

Sources:

- [Mikael Henriksson (@mhenrixon) on X](https://x.com/mhenrixon/status/2130361566247735634) — Dec 8, 2026

## Why it works

**High-frequency agent file churn triggers nonstop Spotlight indexing.** Running multiple continuous Claude Code (or similar) agents 24/7 on macOS constantly writes source edits, git worktrees, test caches, and build outputs. *Inferred from macOS behavior and the author's CPU load observation:* Spotlight's background indexers (`mds` / `mdworker`) react to every file event in `~/Code`, burning a staggering share of CPU right when local builds and test suites need it most.

## How to Apply

- **Local setup:** Open **System Settings → Spotlight → Search Privacy** and add `~/Code` (or your top-level repos directory) as a "don't index" folder.
- **Plan files:** Include Spotlight exclusion in macOS workstation setup checklists for multi-agent development.
