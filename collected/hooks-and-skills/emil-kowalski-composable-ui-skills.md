---
entry_kind: collected
id: emil-kowalski-composable-ui-skills
title: "Composable UI skills, doctor audits, and disposable tools"
category: hooks-and-skills
tags: [skills, prompts, ui, agents, doctor, tools]
author: "Emil Kowalski (@emilkowalski)"
source_url: "https://aiforui.dev/"
date_saved: "2026-12-25"
summary: "Split UI taste into small composable skills, prune bloated prompts via /doctor audits as models improve, and build small disposable preview/verification tools."
apply_to: [skills, hooks, plan-files]
---

# Composable UI skills, doctor audits, and disposable tools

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

Related practice from the same body of work: encode design-system taste into tokens, component metadata (`whenNotToUse`, limits, aliases), and a linter that catches raw hex, one-off spacing, and duplicate primary buttons. Review loops can prototype several variations, then inspect the exact frame that feels wrong.

## Caveats / Gotchas

A skill that tries to cover typography, surfaces, motion, and product thinking becomes the bloated prompt it was meant to replace. Do not keep obsolete “always do X” rules after a model no longer needs them. Disposable tools should stay single-purpose; a Theme Lab is useful because it previews tokens, not because it is a second app. Prompts from [aiforui.dev/prompts](https://aiforui.dev/prompts) are starting points; frequent ones should graduate into skills.

## How to Apply

- **Skills:** Split UI guidance into the narrow skills above. Keep each skill strict, focused, and reasoned.
- **Hooks:** After a model upgrade, run a `/doctor` pass over skill files and delete instructions the model now follows by default.
- **Plan files:** For UI architecture work, list which skill owns each concern and which disposable tool will verify the result (token preview, animation scrubber, layout-shift recorder).
