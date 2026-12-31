---
type: Collected Advice
title: Composable UI skills, doctor audits, and disposable tools
description: Split UI taste into small composable skills, prune bloated prompts
  via /doctor audits as models improve, and build small disposable
  preview/verification tools.
resource: https://aiforui.dev/
tags:
  - skills
  - prompts
  - ui
  - agents
  - doctor
  - tools
status: stable
sources:
  - id: aiforui-dev
    resource: https://aiforui.dev/
    title: AI for UI
    author: human:emilkowalski
  - id: github-com-emilkowalski-skills-pull-78
    resource: https://github.com/emilkowalski/skills/pull/78
    title: Merge the animation skills into two, with six ways to use
      improve-animations
    author: human:emilkowalski
    x-ua-published-at: 2026-12-25T22:36:36Z
  - id: github-com-emilkowalski-skills
    resource: https://github.com/emilkowalski/skills
    title: emilkowalski/skills
    author: human:emilkowalski
  - id: aiforui-dev-prompts
    resource: https://aiforui.dev/prompts
    title: AI for UI prompts
    author: human:emilkowalski
  - id: x-2133541558259515411
    resource: https://x.com/emilkowalski/status/2133541558259515411
    title: Emil Kowalski (@emilkowalski) on X
    author: human:emilkowalski
    x-ua-post-id: "2133541558259515411"
    x-ua-published-at: 2026-12-17T12:35:21.000Z
    x-ua-author-id: "1255500442898964481"
    x-ua-conversation-id: "2130699568144863633"
  - id: x-2131439559682777407
    resource: https://x.com/emilkowalski/status/2131439559682777407
    title: Emil Kowalski (@emilkowalski) on X
    author: human:emilkowalski
    x-ua-post-id: "2131439559682777407"
    x-ua-published-at: 2026-12-11T17:22:45.000Z
    x-ua-author-id: "1255500442898964481"
    x-ua-conversation-id: "2130699568144863633"
  - id: x-2130796150353506634
    resource: https://x.com/emilkowalski/status/2130796150353506634
    title: Emil Kowalski (@emilkowalski) on X
    author: human:emilkowalski
    x-ua-post-id: "2130796150353506634"
    x-ua-published-at: 2026-12-09T22:46:05.000Z
    x-ua-author-id: "1255500442898964481"
    x-ua-conversation-id: "2130699568144863633"
  - id: x-2130699568144863633
    resource: https://x.com/emilkowalski/status/2130699568144863633
    title: Emil Kowalski (@emilkowalski) on X
    author: human:emilkowalski
    x-ua-post-id: "2130699568144863633"
    x-ua-published-at: 2026-12-09T16:22:18.000Z
    x-ua-author-id: "1255500442898964481"
    x-ua-conversation-id: "2130699568144863633"
  - id: github-com-emilkowalski-skills-pull-80
    resource: https://github.com/emilkowalski/skills/pull/80
    title: emilkowalski/skills PR 80
    author: human:emilkowalski
    x-ua-published-at: 2026-12-26T21:33:13Z
  - id: github-com-emilkowalski-skills-pull-81
    resource: https://github.com/emilkowalski/skills/pull/81
    title: emilkowalski/skills PR 81
    author: human:emilkowalski
    x-ua-published-at: 2026-12-26T23:21:55Z
  - id: github-com-emilkowalski-skills-pull-79
    resource: https://github.com/emilkowalski/skills/pull/79
    title: emilkowalski/skills PR 79
    author: human:emilkowalski
    x-ua-published-at: 2026-12-26
x-ua-id: emil-kowalski-composable-ui-skills
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: Emil Kowalski (@emilkowalski)
  handle: emilkowalski
  x_user_id: "1255500442898964481"
  actor: human:emilkowalski
x-ua-posted-at: 2026-12-09T16:22:18.000Z
x-ua-posted-at-basis: x-2130699568144863633
x-ua-latest-source-at: 2026-12-26T23:21:55Z
x-ua-saved-at: 2026-12-25
x-ua-apply-to:
  - skills
  - hooks
  - plan-files
x-ua-why:
  summary: Split UI taste into small composable skills, prune bloated prompts via
    /doctor audits as models improve, and build small disposable
    preview/verification tools.
  section: Core Takeaway
x-ua-thumbnail:
  resource: /assets/thumbnails/emil-kowalski-composable-ui-skills.png
  alt: Dithered drawing of blue pens, a pink utility knife, a small flower, and a
    standing mirror.
x-ua-version: 2
x-ua-revisions:
  - version: 1
    type: create
    source: x-2130699568144863633
    posted-at: 2026-12-09T16:22:18.000Z
    recorded-at: 2026-12-25
    author: human:emilkowalski
    why: Split UI taste into small composable skills, prune bloated prompts via
      /doctor audits as models improve, and build small disposable
      preview/verification tools.
  - version: 2
    type: update
    source: github-com-emilkowalski-skills-pull-78
    posted-at: 2026-12-25T22:36:36Z
    recorded-at: 2026-12-28
    author: human:emilkowalski
    change: "Recorded that Emil merged six animation skills into two
      (emil-design-eng and improve-animations with six modes), taking the repo
      from 23 skills to 17, with his eval numbers. Also noted the eval-driven
      fixes in PRs #80/#81."
    why: "Stated by Emil in PR #78: several animation skills answered the same
      request, so the agent had to guess which one to load. Narrow skills still
      help, but skills that overlap on the same request get merged and split by
      mode instead."
x-ua-updated-at: 2026-12-28
---

# Composable UI skills, doctor audits, and disposable tools

> Updated 2026-12-28 (v2)

Sources: [AI for UI](https://aiforui.dev/) · [Skills repo](https://github.com/emilkowalski/skills) · [Prompts](https://aiforui.dev/prompts) · [`/ui-research`](https://x.com/emilkowalski/status/2133541558259515411) · [`/emil-design-eng`](https://x.com/emilkowalski/status/2131439559682777407) · [`/doctor` audit](https://x.com/emilkowalski/status/2130796150353506634) · [disposable tools](https://x.com/emilkowalski/status/2130699568144863633)

## Core Takeaway

Encode taste as small composable skills instead of one giant prompt. As models improve, audit and prune handholding. When prompting feels like a casino, build a small disposable preview or verification tool and use it.

## Technical Details / Code

Composable narrow skills over one giant doc:

- `/ui-research`
- `/emil-design-eng`
- `/surfaces`
- `/typography`
- `/interaction-details`
- `/prep-for-prod`
- `/product-thinking`

Prune skills as models improve: run a `/doctor` prompt-audit to cut handholding that newer models no longer need, reducing instruction noise.

Build small disposable single-purpose preview/verification tools (like Serval’s Theme Lab) instead of prompting endlessly.

### Update Dec 26, 2026: overlapping skills get merged (skills repo PR #78)

In [PR #78](https://github.com/emilkowalski/skills/pull/78), "Merge the animation skills into two, with six ways to use improve-animations", Emil merged six animation skills into two others. The repo went from 23 skills to 17.

- `emil-design-eng` now does everything `/animate` did, keeping its build sequence with recipes and techniques in reference files.
- `improve-animations` became the one skill for motion that already exists, with six modes: `review` (was `/review-animations`), `audit` (was `/improve-animations`), `find` (was `/find-animation-opportunities`), `remove` (was `/remove-animations`), `interrupt` (was `/interrupt-ui`), and `performance` (was `/animation-performance`). You can type a mode, or the skill picks one from the request. All six share one `RULES.md`.
- Reviewing motion is no longer manual-only, so Claude can load it on its own.

Eval numbers from the PR, old vs new skills on the same prompts:

| Check | Before | After |
| --- | --- | --- |
| `performance` prompts load the right skill | 20/35 | 21/35 |
| `interrupt` prompts load the right skill | 20/25 | 20/25 |
| Build and review quality, 9 cases × 3 runs | 98.8% | 99.4% |

One prompt got slightly worse: "our toolbar tooltips feel slow" loaded `emil-design-eng` 3 of 5 times, down from 5 of 5.

**Why (stated by Emil in the PR):** "Several animation skills answered the same request, so the agent had to guess which one to load."

Follow-up fixes: [PR #80](https://github.com/emilkowalski/skills/pull/80) and [PR #81](https://github.com/emilkowalski/skills/pull/81) fixed problems a blind review of the replies behind aiforui.dev/evals found, where the skills made answers worse (for example review suggestions whose code did not work when pasted, and swipe recipes that misjudged flicks). [PR #79](https://github.com/emilkowalski/skills/pull/79) fixed the Expo press recipe crashing on Reanimated 4. These are content fixes, not a change in the advice.

Related practice from the same body of work: encode design-system taste into tokens, component metadata (`whenNotToUse`, limits, aliases), and a linter that catches raw hex, one-off spacing, and duplicate primary buttons. Review loops can prototype several variations, then inspect the exact frame that feels wrong.

## Caveats / Gotchas

A skill that tries to cover typography, surfaces, motion, and product thinking becomes the bloated prompt it was meant to replace. The reverse also bites: several narrow skills that answer the same request make the agent guess which one to load, which is why Emil merged the animation skills (PR #78). Do not keep obsolete “always do X” rules after a model no longer needs them. Disposable tools should stay single-purpose; a Theme Lab is useful because it previews tokens, not because it is a second app. Prompts from [aiforui.dev/prompts](https://aiforui.dev/prompts) are starting points; frequent ones should graduate into skills.

## How to Apply

- **Skills:** Split UI guidance into the narrow skills above. Keep each skill strict, focused, and reasoned. When several skills answer the same request, merge them into one skill with modes, as Emil did for animation.
- **Hooks:** After a model upgrade, run a `/doctor` pass over skill files and delete instructions the model now follows by default.
- **Plan files:** For UI architecture work, list which skill owns each concern and which disposable tool will verify the result (token preview, animation scrubber, layout-shift recorder).

## Revision history

- v2 · 2026-12-28 · update · cause: [emilkowalski/skills PR #78](https://github.com/emilkowalski/skills/pull/78). Recorded the merge of six animation skills into two, because several skills answered the same request and the agent had to guess which to load.
