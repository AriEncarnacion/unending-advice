---
type: Collected Advice
title: "Emil Kowalski: 18 targeted UI prompts across five build-and-review phases"
description: Curated set of 18 concrete UI prompts organized by phase (polishing what works, taking things out, state and architecture, performance, and reviewing work) that force agents to test real failure modes, capture before-and-after proof, and graduate recurring prompts into skills.
resource: https://aiforui.dev/prompts
tags:
  - prompts
  - ui-craft
  - polish
  - layout-shift
  - performance
  - skills
status: stable
sources:
  - id: x-2132451577638044081
    resource: https://x.com/emilkowalski/status/2132451577638044081
    title: Emil Kowalski (@emilkowalski) on X — curated UI prompts page
    author: human:emilkowalski
    x-ua-post-id: "2132451577638044081"
    x-ua-published-at: 2026-12-14T12:24:09.000Z
    x-ua-author-id: "1255500442898964481"
    x-ua-conversation-id: "2132451577638044081"
  - id: aiforui-prompts
    resource: https://aiforui.dev/prompts
    title: "AI Prompts for Building Better UI — aiforui.dev/prompts"
    author: human:emilkowalski
    x-ua-published-at: 2026-12-14
x-ua-id: emil-kowalski-17-ui-prompts
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: Emil Kowalski (@emilkowalski)
  handle: emilkowalski
  x_user_id: "1255500442898964481"
  actor: human:emilkowalski
x-ua-posted-at: 2026-12-14T12:24:09.000Z
x-ua-posted-at-basis: x-2132451577638044081
x-ua-latest-source-at: 2026-12-14T12:24:09.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - skills
  - code
x-ua-why:
  summary: Open-ended "make this look better" prompts invite generic AI slop because the agent has no concrete failure mode or verification bar; short, symptom-driven prompts that demand real browser conditions (throttled 3G, touch emulation, keyboard-only) and before-and-after visual proof produce targeted fixes and reveal which recurring prompts deserve to become permanent skills.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/emil-kowalski-17-ui-prompts.png
  alt: Dithered blue ink drawing of an open brass index card box holding tabbed calibration cards with one pink-highlighted card pulled slightly up, flanked by a caliper and loupe.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2132451577638044081
    posted-at: 2026-12-14T12:24:09.000Z
    recorded-at: 2026-12-30
    author: human:emilkowalski
    why: Open-ended UI prompts invite generic slop; symptom-driven prompts with concrete browser test conditions and before-and-after proof force real fixes and naturally graduate into reusable skills.
x-ua-relations:
  - type: see_also
    id: emil-kowalski-composable-ui-skills
    path: /hooks-and-skills/emil-kowalski-composable-ui-skills.md
    note: How recurring prompts from this list graduate into focused, composable UI skills
---

# Emil Kowalski: 18 targeted UI prompts across five build-and-review phases

Sources:

- [Emil Kowalski (@emilkowalski) on X](https://x.com/emilkowalski/status/2132451577638044081) — Dec 14, 2026
- [Prompts for Building Better Interfaces (aiforui.dev/prompts)](https://aiforui.dev/prompts) — Emil Kowalski (17 at launch, expanded to 18)

## Why it works

- Generic requests ("polish this page", "make it faster") leave the agent guessing what matters and frequently add decorative clutter instead of fixing real defects.
- Each prompt in the collection targets a single observable symptom ("the button moved right before I clicked it", "this modal has five booleans and they keep disagreeing", "I can't tab to the menu") and asks the agent to test under realistic constraints (different widths, touch emulation, throttled 3G, cache disabled) and return before-and-after screenshots or video.
- Requiring visual before-and-after evidence prevents the agent from claiming a fix worked without running the app, and gives you a fast review artifact.
- Prompts serve as the lightweight proving ground for skills: Emil explicitly notes that whenever he runs a prompt repeatedly (like Fix Layout Shift), he promotes it into a skill so it can be invoked with a single command or triggered automatically.

## The Five Prompt Categories

1. **Polishing what works** — Run on existing pages:
   - *Polish pass* (`@emilkowalski`): test across widths, touch emulation, and throttled 3G; fix anything broken or off; save before/after screenshots.
   - *Fix layout shift* (`@emilkowalski`): load every page with slow connection and cache disabled, record shifts on load and interaction, fix root causes (reserve space, set dimensions, tabular numbers, sized skeletons), record before/after video.
   - *Size skeletons to the real UI* (`@aidenybai`) and *Keyboard only* (`@MohakBajaj5`).
2. **Taking things out** — Subtract visual and copy noise:
   - *Cut the extra words* (`@Voxyz_ai`), *Remove the slop* (`@LukeW`), *Rebuild on a scale* (`@Voxyz_ai` — unify inconsistent spacing and grays onto one scale).
3. **State and architecture** — Prevent recurring UI bugs:
   - *Implicit state machines* (`@steveruizok` — replace disagreeing booleans), *Learn from last week's bugs* (`@steveruizok`).
4. **Performance** — Push past "already fast enough":
   - *The missing 10x* (`@tobi`), *A smaller first load* (`@pontusab`), *Faster web fonts* (`@shuding`).
5. **Reviewing the work** — Close the loop before shipping:
   - *Make it verifiable* (`@mattpocockuk`), *Avoid AI slop* (`@trq212`), *Hand off the plan* (`@mitchellh`), *Everything that's broken* (`@alexalbert__`), *Could this be simpler?* (`@dhh`), *A little delusional* (`@poteto`).

## How to Apply

- Keep a short prompt index mapped to concrete symptoms rather than one giant "frontend quality" mega-prompt.
- Always require a verifiable before-and-after artifact (screenshot, video, or trace) on UI polish prompts so the agent has to actually render and interact with the app.
- When you find yourself pasting the same prompt more than twice, promote it into a dedicated skill with explicit checklists and triggers.
