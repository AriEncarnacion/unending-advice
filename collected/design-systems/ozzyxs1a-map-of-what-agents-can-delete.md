---
type: Collected Advice
title: "ozzy: Map every agent permission from the person who granted it to what
  it can delete"
description: A permissions screen that draws each grant as a flow from the
  person who gave it, to the agent, to the app, to the action (read, edit, send,
  delete), highlights destructive access that is allowed but never used, and
  lets you turn it off one path at a time or all at once with undo.
resource: https://x.com/ozzyxs1a/status/2138610794182922432
tags:
  - agent-permissions
  - agent-native-ui
  - least-privilege
  - sankey
  - destructive-actions
  - undo
status: stable
sources:
  - id: x-2138610794182922432
    resource: https://x.com/ozzyxs1a/status/2138610794182922432
    title: ozzy (@ozzyxs1a) on X
    author: human:ozzyxs1a
    x-ua-post-id: "2138610794182922432"
    x-ua-published-at: 2026-12-31T12:18:41.000Z
    x-ua-author-id: "2061420038314192897"
    x-ua-conversation-id: "2138610794182922432"
x-ua-id: ozzyxs1a-map-of-what-agents-can-delete
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: ozzy (@ozzyxs1a)
  handle: ozzyxs1a
  x_user_id: "2061420038314192897"
  actor: human:ozzyxs1a
x-ua-posted-at: 2026-12-31T12:18:41.000Z
x-ua-posted-at-basis: x-2138610794182922432
x-ua-latest-source-at: 2026-12-31T12:18:41.000Z
x-ua-saved-at: 2027-01-02
x-ua-apply-to:
  - code
  - plan-files
x-ua-why:
  summary: "ozzy's design focuses on the gap between what agents are allowed to do
    and what they have actually used (240 allowed, 80 used, 150 not used).
    Inference: tracing each permission back to the person who granted it makes
    accountability visible, and surfacing unused delete and send access turns
    least privilege into a one-click cleanup instead of an audit."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/ozzyxs1a-map-of-what-agents-can-delete.png
  alt: Dithered pegboard of keys on hooks with strings running to a row of
    padlocks and scissors, one padlock pink.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2138610794182922432
    posted-at: 2026-12-31T12:18:41.000Z
    recorded-at: 2027-01-02
    author: human:ozzyxs1a
    why: "ozzy's design focuses on the gap between what agents are allowed to do and
      what they have actually used (240 allowed, 80 used, 150 not used).
      Inference: tracing each permission back to the person who granted it makes
      accountability visible, and surfacing unused delete and send access turns
      least privilege into a one-click cleanup instead of an audit."
---

# ozzy: Map every agent permission from the person who granted it to what it can delete

Sources:

- [ozzy (@ozzyxs1a) on X](https://x.com/ozzyxs1a/status/2138610794182922432) — Dec 31, 2026, "I designed a map of everything your agents can delete" (video of the interface)

## Why it works

**Show who granted the access.** The center of the screen, titled "What your agents can touch", is a flow diagram with four columns: **Given by** (Mayo, Leo, Priya, Sam), **Agent** (Claude, GPT, Cursor, Gemini), **App** (GitHub, Slack, Drive, Notion, Airtable, Linear, Figma), and **Can** (Read, Edit, Send, Delete). Selecting a row lights up one path, for example Mayo → GPT → Drive → Delete. *Inference, not stated by ozzy:* every agent permission traces back to a person, so the screen answers who is responsible without a separate audit log.

**Lead with allowed versus used.** The header shows "150 not used", "240 allowed", "80 used". The left list, "Worth a look", ranks unused destructive access: "Delete in Drive 19", "Delete in GitHub 9", "Send in Slack 9", and so on. The detail panel for a path lists each resource with its last use ("Contracts 11 d ago", "Taxes Off", "Handbook Never"). *Inference:* access that was granted but never used is pure risk, so putting that number first makes least privilege the default action.

**Color by risk.** Flow lines stay gray for Read, turn orange toward Send, and end in red at Delete.

**Fix one path, or everything, with undo.** Each path has a scoped button ("Turn off 19 unused" → "19 turned off, undo"). At the bottom, "Turn off all unused" clears every path, the header drops to "0 unused", and the button becomes "Undo".

## Core Takeaway

For agent-native permission UIs, draw each grant as person → agent → app → action, rank destructive access by how much is allowed but unused, and make removing it a scoped, undoable click.

## Technical Details / Code

Screen structure from the video:

| Region | Contents |
| --- | --- |
| Header | "What your agents can touch", counters (not used / allowed / used), time filter 7 / 30 / 90 days |
| Left list | "Worth a look": action + app with unused count, "Turn off all unused" |
| Center | Four-column flow: Given by → Agent → App → Can |
| Right panel | "GPT can delete in Drive", "Mayo gave this access", Allowed vs Used, resources with "Last used", scoped turn-off button |

## Caveats / Gotchas

This is a design concept shown in a short video, not a shipped product or an open spec. The names, apps, and counts are example data in the mockup. A real version needs actual per-resource usage data from each app to compute "not used".

## How to Apply

- **Code:** In an agent permissions screen, store who granted each permission and when each resource was last used, then render the grant chain and an allowed-vs-used summary.
- **Plan files:** When designing agent access controls, plan for a least-privilege review: rank unused Delete and Send access first, offer a per-path and a bulk removal, and always provide undo.
