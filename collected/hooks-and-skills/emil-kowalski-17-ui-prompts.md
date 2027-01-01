---
type: Collected Advice
title: "Emil Kowalski: 18 targeted UI prompts across five build-and-review phases"
description: Curated set of 18 concrete UI prompts organized by phase (polishing
  what works, taking things out, state and architecture, performance, and
  reviewing work) that force agents to test real failure modes, capture
  before-and-after proof, and graduate recurring prompts into skills.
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
    title: AI Prompts for Building Better UI — aiforui.dev/prompts
    author: human:emilkowalski
    x-ua-published-at: 2026-12-14
  - id: x-2138964725945762229
    resource: https://x.com/emilkowalski/status/2138964725945762229
    title: Emil Kowalski (@emilkowalski) on X (video)
    author: human:emilkowalski
    x-ua-post-id: "2138964725945762229"
    x-ua-published-at: 2027-01-01T11:45:05.000Z
    x-ua-author-id: "1255500442898964481"
    x-ua-conversation-id: "2138964725945762229"
  - id: x-2138964963448492094
    resource: https://x.com/emilkowalski/status/2138964963448492094
    title: Emil Kowalski (@emilkowalski) on X
    author: human:emilkowalski
    x-ua-post-id: "2138964963448492094"
    x-ua-published-at: 2027-01-01T11:46:01.000Z
    x-ua-author-id: "1255500442898964481"
    x-ua-conversation-id: "2138964725945762229"
  - id: emil-find-me-a-prompt
    resource: https://aiforui.dev/skills/find-me-a-prompt
    title: /find-me-a-prompt Skill
    author: human:emilkowalski
    x-ua-published-at: 2026-12-30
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
x-ua-latest-source-at: 2027-01-01T11:46:01.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - skills
  - code
x-ua-why:
  summary: Open-ended "make this look better" prompts invite generic AI slop
    because the agent has no concrete failure mode or verification bar; short,
    symptom-driven prompts that demand real browser conditions (throttled 3G,
    touch emulation, keyboard-only) and before-and-after visual proof produce
    targeted fixes and reveal which recurring prompts deserve to become
    permanent skills.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/emil-kowalski-17-ui-prompts.png
  alt: Dithered blue ink drawing of an open brass index card box holding tabbed
    calibration cards with one pink-highlighted card pulled slightly up, flanked
    by a caliper and loupe.
x-ua-version: 2
x-ua-revisions:
  - version: 1
    type: create
    source: x-2132451577638044081
    posted-at: 2026-12-14T12:24:09.000Z
    recorded-at: 2026-12-30
    author: human:emilkowalski
    why: Open-ended UI prompts invite generic slop; symptom-driven prompts with
      concrete browser test conditions and before-and-after proof force real
      fixes and naturally graduate into reusable skills.
  - version: 2
    date: 2027-01-01
    type: update
    cause: https://x.com/emilkowalski/status/2138964725945762229
    source: x-2138964725945762229
    posted-at: 2027-01-01T11:45:05.000Z
    recorded-at: 2027-01-01
    author: human:emilkowalski
    change: Added Emil's /find-me-a-prompt skill, which selects evidence-backed
      prompts from this collection for the current project.
    why: Emil explains that most of these prompts sound useful for any project, so
      picking by title doesn't work; the skill requires project evidence and
      shows the chosen prompts before running them.
x-ua-relations:
  - type: see_also
    id: emil-kowalski-composable-ui-skills
    path: /hooks-and-skills/emil-kowalski-composable-ui-skills.md
    note: How recurring prompts from this list graduate into focused, composable UI
      skills
x-ua-updated-at: 2027-01-01
---

# Emil Kowalski: 18 targeted UI prompts across five build-and-review phases

> Updated 2027-01-01 (v2)

Sources:

- [Emil Kowalski (@emilkowalski) on X](https://x.com/emilkowalski/status/2132451577638044081) — Dec 14, 2026
- [Prompts for Building Better Interfaces (aiforui.dev/prompts)](https://aiforui.dev/prompts) — Emil Kowalski (17 at launch, expanded to 18)
- [Emil Kowalski (@emilkowalski) on X](https://x.com/emilkowalski/status/2138964725945762229) — Jan 1, 2027 (video)
- [Emil Kowalski (@emilkowalski) on X](https://x.com/emilkowalski/status/2138964963448492094) — Jan 1, 2027
- [/find-me-a-prompt Skill](https://aiforui.dev/skills/find-me-a-prompt) — Emil Kowalski, linked from his X reply

## Why (v2 update)

**Pick prompts by evidence, not by title.** Emil's [`/find-me-a-prompt`](https://x.com/emilkowalski/status/2138964725945762229) skill selects from a curated list based on the user's needs. The [skill page he linked](https://aiforui.dev/skills/find-me-a-prompt) explains that most of these prompts sound useful for any project, "which is exactly why picking by title doesn't work." Every suggestion therefore needs something found in the project: a file and line, a count, a commit, or the user's own words.

Emil compares three ways of using the collection: without the skill, the agent reviewed the project and asked before fixing anything; pasting a link to the prompts page worked, but the user only found out what it ran at the end. With the skill, the user first sees which prompts fit, where in the code the agent saw that, and the order they will run in.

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

### Update Jan 1, 2027: /find-me-a-prompt selects from this collection

`npx skills@latest add emilkowalski/skills --skill find-me-a-prompt` installs the skill. Its video shows examples from this collection, including the responsive polish, layout shift, simplicity, and design-decisions prompts. Start with a described problem, or run it without one and let it inspect the project:

```text
/find-me-a-prompt I have usage left, what’s worth running on this project?
```

- **Keep prompts word for word.** Show and run the prompt as written, typos and lowercase included, because "the wording is why it works." Name a target on a separate line if needed.
- **Suggest three at most.** Eighteen options is the page the user already has, and one good match is enough.
- **Look, don't audit.** Finding is read-only and needs only enough evidence to know a prompt fits. Start with cheap checks: `package.json`, routes, `git status`, and the last two weeks of git log.
- **Prioritize by cost to users.** Things that break come first, then slowness, then appearance, then mess that only people working on the code notice. A broad "everything broken" prompt never ranks above a narrower one.
- **Show the full choice.** Each suggestion gives the prompt's name and author, the strongest evidence, the full prompt, and whether it edits code or only reports. Users can't choose between prompts they haven't read and may want to run one elsewhere. If nothing fits, say so.

If the user asks to run everything that fits, the skill lists all prompts first and then runs them one at a time: reports, taking things out, rebuilding, performance, and finally polish, because earlier steps change or delete what would be polished. It checks that the project still builds between prompts. Before an editing prompt, it warns about uncommitted work so the user's changes don't end up in the same diff.

## Caveats / Gotchas

The page's introductory summary says the skill picks from prompts by people including Tobi Lütke and DHH, while the full skill text says its bundled PROMPTS.md holds the 18 prompts from aiforui.dev/prompts. If `/fix-layout-shift` is installed, the skill suggests that instead of the layout-shift prompt, because it does the same job with a script that measures the shifts.

## How to Apply

- Keep a short prompt index mapped to concrete symptoms rather than one giant "frontend quality" mega-prompt.
- Always require a verifiable before-and-after artifact (screenshot, video, or trace) on UI polish prompts so the agent has to actually render and interact with the app.
- When you find yourself pasting the same prompt more than twice, promote it into a dedicated skill with explicit checklists and triggers.
- For an existing project, run `/find-me-a-prompt` to choose from this list using evidence from the code, and review the full prompts before anything edits files.

## Revision history

- v2 · 2027-01-01 · update · cause: [Emil Kowalski (@emilkowalski) on X](https://x.com/emilkowalski/status/2138964725945762229). Added Emil's /find-me-a-prompt skill, which selects evidence-backed prompts from this collection for the current project. Why: Emil explains that most of these prompts sound useful for any project, so picking by title doesn't work; the skill requires project evidence and shows the chosen prompts before running them.
