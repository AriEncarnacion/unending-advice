---
type: Collected Advice
title: "Ana: Scale a UI sound to how much the action matters"
description: Group interactions into tiers and give each tier its own sound weight, so small frequent taps get a soft tick, normal steps a moderate tone, and big consequential wins a fuller, louder chime.
resource: https://x.com/anahoward/status/2138310644625711169
tags:
  - sound-design
  - micro-interactions
  - feedback
  - ux
  - design-tokens
status: stable
sources:
  - id: x-2138310644625711169
    resource: https://x.com/anahoward/status/2138310644625711169
    title: Ana (@anahoward) on X (video)
    author: human:anahoward
    x-ua-post-id: "2138310644625711169"
    x-ua-published-at: 2026-12-30T16:26:00.000Z
    x-ua-author-id: "1312161007935029249"
    x-ua-conversation-id: "2138310644625711169"
x-ua-id: anahoward-sound-matches-action-weight
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Ana (@anahoward)
  handle: anahoward
  x_user_id: "1312161007935029249"
  actor: human:anahoward
x-ua-posted-at: 2026-12-30T16:26:00.000Z
x-ua-posted-at-basis: x-2138310644625711169
x-ua-latest-source-at: 2026-12-30T16:26:00.000Z
x-ua-saved-at: 2026-12-31
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: "Ana states the rule outright: the sound of an action should match how much it matters. Inference: one sound for everything either nags on tiny frequent taps or undersells big wins, so tiering sound weight lets the ear tell the user how consequential the thing they just did was."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/anahoward-sound-matches-action-weight.png
  alt: Dithered row of three hand bells growing from small to very large, with the largest bell in pink.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2138310644625711169
    posted-at: 2026-12-30T16:26:00.000Z
    recorded-at: 2026-12-31
    author: human:anahoward
    why: "Ana states the rule outright: the sound of an action should match how much it matters. Inference: tiering sound weight keeps frequent small taps quiet and makes big wins feel earned."
---

# Ana: Scale a UI sound to how much the action matters

Sources:

- [Ana (@anahoward) on X](https://x.com/anahoward/status/2138310644625711169) — Dec 30, 2026 (16-second demo video with sound)

## Why it works

**Feedback should be proportional.** Ana's post states the rule directly: "the sound of an action should match how much it matters." The demo's own checklist copy says it the same way: "Subtle for small taps" and "Strong for big wins."

*Inference, not stated by Ana:* if every interaction plays the same sound, small frequent actions (slider drags, keypad taps, sub-task checks) become noise, and the moments that should feel like a payoff (finishing a whole task, sending money) sound no different from a tap. Tiering sound weight lets the ear tell the user how consequential an action was, without them reading anything.

## Core Takeaway

Sort your app's interactions by importance and give each tier its own sound weight: soft and quiet for small, frequent actions; moderate for ordinary steps; fuller, louder, more resonant for big, consequential completions.

## Technical Details / Code

What the demo video shows, tier by tier:

| Tier | Sound character | Examples in the video |
| --- | --- | --- |
| Subtle | soft, quiet ticks and pops | short slider drags, keypad typing, checking off sub-tasks |
| Normal | moderate volume, a little more resonant | pressing a "Review" button to move to the next step |
| Strong | louder, heavier, multi-tone or celebratory chime | checking off a parent task, a successful money send |

The video ends on Ana's sound package, shown on screen as:

```bash
bun add @anaarsonist/ruido
```

with docs at `ruido.ana.sh` (package name and URL read from the video's closing frame).

## Caveats / Gotchas

The post is a short demo, not a written spec: it shows three tiers but gives no decibel, duration, or frequency values. The package name and URL come from the video's on-screen text, not from the post body.

## How to Apply

- **Code:** Define sound as a token with tiers (`subtle`, `normal`, `strong`) and map each component interaction to a tier rather than picking one-off sounds per screen. Reserve `strong` for completions and irreversible or high-value actions.
- **Skills:** In UI-review or design-system skills, flag any interaction that plays a strong sound for a frequent, low-stakes action, or a subtle sound for a major completion.
