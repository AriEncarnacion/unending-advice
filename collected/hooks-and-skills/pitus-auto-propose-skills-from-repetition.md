---
type: Collected Advice
title: "Phil Pitus: Surface an inline 'Turn this into a skill?' card when users repeat tasks"
description: Instead of making users remember to author skills manually, detect frequently repeated prompts and show a non-blocking inline card above the composer that saves the workflow as a /slash skill in one click.
resource: https://x.com/pitus_/status/2131039108982038843
tags:
  - agent-ux
  - skills
  - workflow
  - slash-commands
  - design-systems
status: stable
sources:
  - id: x-2131039108982038843
    resource: https://x.com/pitus_/status/2131039108982038843
    title: Phil Pitus (@pitus_) on X (video)
    author: human:pitus_
    x-ua-post-id: "2131039108982038843"
    x-ua-published-at: 2026-12-10T14:51:31.000Z
    x-ua-author-id: "1522902201852743680"
    x-ua-conversation-id: "2131039108982038843"
x-ua-id: pitus-auto-propose-skills-from-repetition
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: Phil Pitus (@pitus_)
  handle: pitus_
  x_user_id: "1522902201852743680"
  actor: human:pitus_
x-ua-posted-at: 2026-12-10T14:51:31.000Z
x-ua-posted-at-basis: x-2131039108982038843
x-ua-latest-source-at: 2026-12-10T14:51:31.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - plan-files
  - skills
  - code
x-ua-why:
  summary: Users rarely pause mid-task to write reusable skills even when they repeat the same prompt every week; proposing a skill inline right when repetition is detected turns passive usage into a one-click /slash command without interrupting the active run.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/pitus-auto-propose-skills-from-repetition.png
  alt: Dithered blue ink drawing of five identical stamped paper tickets leading to a pink-highlighted brass master key and a compact mechanical stamp press.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2131039108982038843
    posted-at: 2026-12-10T14:51:31.000Z
    recorded-at: 2026-12-30
    author: human:pitus_
    why: Users rarely pause mid-task to write reusable skills even when they repeat the same prompt every week; proposing a skill inline right when repetition is detected turns passive usage into a one-click /slash command without interrupting the active run.
---

# Phil Pitus: Surface an inline "Turn this into a skill?" card when users repeat tasks

Sources:

- [Phil Pitus (@pitus_) on X](https://x.com/pitus_/status/2131039108982038843) — Dec 10, 2026 (UI prototype video)

## Why it works

**Capture skills at the moment of repetition, not in a separate settings flow.** *Inferred from the prototype interaction:* Users who repeatedly type prompts like "Give me before and after of these design changes" know the workflow is recurring, but rarely stop to author a skill file. Showing a lightweight inline card directly above the composer while the agent is already working—stating the concrete trigger ("You've asked for a before and after 5 times this week") with just **Not now** and **Yes**—removes authoring friction without blocking the current task.

## The Interaction Pattern (from video)

1. User submits a repeated prompt ("Give me before and after of these design changes").
2. While the agent streams progress ("Capturing screen 2 of 3 on main"), an attached tray rises above the composer: **"Turn this into a skill? You've asked for a before and after 5 times this week."** with `Not now` and `Yes`.
3. Clicking **Yes** immediately saves `/before-after`, confirms inline (**"Saved. Type `/` to use it."**), and records `✓ Skill saved: /before-after` in the turn summary.
4. On the next turn, the user invokes `/before-after what changed` directly from the composer.

## How to Apply

- **Plan files / Code:** When designing agent-native product UIs, treat skill creation as a non-blocking inline suggestion triggered by observed repetition count rather than a standalone configuration form.
