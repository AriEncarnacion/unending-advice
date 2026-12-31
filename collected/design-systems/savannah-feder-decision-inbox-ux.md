---
type: Collected Advice
title: "Savannah Feder: The Decision Inbox UX pattern for agent-scale human attention"
description: "When intelligence scales exponentially while human attention stays fixed, one-at-a-time chat windows break down; a Decision Inbox replaces chat threads with a ranked queue of structured decision cards (visual diffs, options, keyboard triage) filtered from every agent and channel."
resource: https://x.com/SavannahFeder/status/2133772326617702680
tags:
  - agent-ux
  - design-systems
  - decision-inbox
  - human-in-the-loop
  - interaction-design
status: stable
sources:
  - id: x-2133772326617702680
    resource: https://x.com/SavannahFeder/status/2133772326617702680
    title: Savannah Feder (@SavannahFeder) on X — the decision inbox UX pattern
    author: human:SavannahFeder
    x-ua-post-id: "2133772326617702680"
    x-ua-published-at: 2026-12-18T03:52:20.000Z
    x-ua-author-id: "290155908"
    x-ua-conversation-id: "2133772326617702680"
x-ua-id: savannah-feder-decision-inbox-ux
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: Savannah Feder (@SavannahFeder)
  handle: SavannahFeder
  x_user_id: "290155908"
  actor: human:SavannahFeder
x-ua-posted-at: 2026-12-18T03:52:20.000Z
x-ua-posted-at-basis: x-2133772326617702680
x-ua-latest-source-at: 2026-12-18T03:52:20.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - plan-files
  - code
x-ua-why:
  summary: "Chat windows were built for one synchronous conversation at a time with no hierarchy for human attention, so they collapse once dozens of background agents run in parallel; an ordered Decision Inbox surfaces only items needing human judgment as visual, keyboard-triageable cards and learns your taste from every decision so fixed attention covers exponentially more work."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/savannah-feder-decision-inbox-ux.png
  alt: Dithered blue ink drawing of an angled desktop metal inbox tray holding ranked decision cards with the frontmost pink-highlighted card lifted above a mechanical toggle lever.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2133772326617702680
    posted-at: 2026-12-18T03:52:20.000Z
    recorded-at: 2026-12-30
    author: human:SavannahFeder
    why: Replacing chat threads with a ranked, visual Decision Inbox aligns multi-agent output with the fastest human review primitive—ordered lists—and compounds human judgment over time.
---

# Savannah Feder: The Decision Inbox UX pattern for agent-scale human attention

Sources:

- [Savannah Feder (@SavannahFeder) on X](https://x.com/SavannahFeder/status/2133772326617702680) — Dec 18, 2026 (post + UI walkthrough video)

## Why it works

- Intelligence is scaling exponentially while human attention stays fixed. Chat interfaces assume one linear thread at a time with no priority hierarchy, forcing humans to babysit multiple agent tabs.
- Ordered lists are the fastest interface humans have for reviewing items at scale (the same reason the inbox won email and the feed won social).
- An attention filter sits in front of background agents and channels (Claude Code, Codex, Slack, email), suppressing routine execution and surfacing only genuine judgment calls in a ranked queue. Each approval, rejection, or preference teaches the filter your taste and priorities so the same human attention covers more autonomous work over time.

## Key UI Anatomy (from the walkthrough)

- **Ranked queue with Inbox Zero state:** Items are sorted by urgency/impact across all connected agents rather than siloed by tool or chat thread.
- **Rich, domain-native decision cards:** Instead of raw text walls, each card renders the exact artifact needed to decide in one glance (e.g., side-by-side visual design variants, tabular deposit/privacy checks, watch-face previews, before/after state diffs).
- **Fast keyboard triage:** Single-key actions (`Space` to approve/confirm, quick edit/reply shortcuts, `Cmd+Enter` to dispatch) let a reviewer clear a queue of agent decisions in seconds.

## How to Apply

- When designing an agent-native product or design system, treat chat as an escape hatch rather than the primary review surface; build reusable **Decision Card** primitives (context, visual comparison/diff, recommended action, keyboard-first approve/edit/reject).
- Feed every human decision back into policy/preference memory so recurring low-risk approvals stop interrupting the queue.
