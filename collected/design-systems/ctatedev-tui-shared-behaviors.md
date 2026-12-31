---
type: Collected Advice
title: "Chris Tate: Behaviors as the shared interaction layer, from UI to terminal"
description: Define interaction logic (focus, typeahead, selection, drag, dismiss) as named behaviors separate from styling, and reuse the same names and composition across surfaces, so anything can be restyled while keyboard and mouse keep working.
resource: https://x.com/ctatedev/status/2137989763873263957
tags:
  - behaviors
  - headless-components
  - accessibility
  - terminal-ui
  - component-architecture
status: stable
sources:
  - id: x-2137989763873263957
    resource: https://x.com/ctatedev/status/2137989763873263957
    title: Chris Tate (@ctatedev) on X (video)
    author: human:ctatedev
    x-ua-post-id: "2137989763873263957"
    x-ua-published-at: 2026-12-29T19:10:56.000Z
    x-ua-author-id: "152108221"
    x-ua-conversation-id: "2137989763873263957"
x-ua-id: ctatedev-tui-shared-behaviors
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: Chris Tate (@ctatedev)
  handle: ctatedev
  x_user_id: "152108221"
  actor: human:ctatedev
x-ua-posted-at: 2026-12-29T19:10:56.000Z
x-ua-posted-at-basis: x-2137989763873263957
x-ua-latest-source-at: 2026-12-29T19:10:56.000Z
x-ua-saved-at: 2026-12-31
x-ua-apply-to:
  - code
  - skills
  - plan-files
x-ua-why:
  summary: "Chris says outright that once behaviors are separate you can restyle anything and keyboard and mouse still work. Inference: keeping the same behavior names and composition as UI SDK means one interaction vocabulary carries across web and terminal, so people and agents learn it once."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/ctatedev-tui-shared-behaviors.png
  alt: Dithered top-down view of an exposed pink latch mechanism with three different door handles (ornate lever, round knob, bar pull) around it.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2137989763873263957
    posted-at: 2026-12-29T19:10:56.000Z
    recorded-at: 2026-12-31
    author: human:ctatedev
    why: "Chris says separating behaviors lets you restyle anything while keyboard and mouse keep working. Inference: reusing UI SDK's behavior names in the terminal gives one interaction vocabulary across surfaces."
---

# Chris Tate: Behaviors as the shared interaction layer, from UI to terminal

Sources:

- [Chris Tate (@ctatedev) on X](https://x.com/ctatedev/status/2137989763873263957) — Dec 29, 2026 (17-second terminal demo video)

## Why it works

**Interaction logic shouldn't live in the skin.** Chris states the payoff directly: "Restyle anything, keyboard and mouse still just work." When focus, typeahead, selection, drag, and dismiss are their own layer, a visual change can't accidentally break how a component is operated.

*Inference, not stated by Chris:* keeping "same names + composition as UI SDK" in the terminal means a dropdown behaves and is described the same way on every surface. A team, or an agent generating components, learns one behavior vocabulary instead of re-implementing interaction rules per platform.

## Core Takeaway

Model behaviors (the interaction logic behind components) as named, composable units that are separate from styling, and keep the same behavior names and composition across every surface your design system targets, including the terminal.

## Technical Details / Code

From Chris's post introducing behaviors in `tui`:

- Behaviors are "the interaction logic behind components: focus, typeahead, selection, drag, dismiss."
- They use the same names and composition as his UI SDK.
- Styling is free to change; keyboard and mouse handling stay intact.

The demo video shows a terminal dropdown being operated by keyboard and mouse: focus moving between items, typeahead jumping to a match, mouse hover highlighting an option, and `esc` dismissing the menu without changing the selection. The video's closing frame shows the install command `npm i tui`.

## Caveats / Gotchas

This is a short product announcement. It names the behaviors and the principle but shows no code for how behaviors are defined or composed, so the API details have to come from the library's own docs.

## How to Apply

- **Code:** In your component library, put focus management, typeahead, selection, drag, and dismiss into headless behavior hooks or modules, and have styled components consume them. Test behaviors once, independent of any skin.
- **Skills:** Tell component-generating agents to compose existing named behaviors rather than hand-writing key and pointer handlers, and to keep behavior names identical across web, native, and terminal targets.
- **Plan files:** List the canonical behavior names for the design system and which components use each, so new surfaces reuse the same vocabulary.
