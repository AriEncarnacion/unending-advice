---
type: Personal Perspective
title: Narrow composable skills vs bundled prompt packs
description: Draft comparison of Emil's narrow composable skills, Theo's named
  hunt prompts, and Boris's nested verify skills, with a tentative question
  about how this repo should package reusable agent guidance.
tags:
  - skills
  - prompts
  - composable
  - doctor
  - verification
status: draft
sources:
  - id: emil-kowalski-composable-ui-skills
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
    title: Composable UI skills, doctor audits, and disposable tools
  - id: theo-claude-codebase-prompts
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/theo-claude-codebase-prompts.md
    title: "Theo: Claude Prompts for Codebase Improvements (10 Prompts)"
  - id: boris-cherny-how-i-use-claude-code
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md
    title: "Boris Cherny: How I Use Claude Code Today (12-Part Thread)"
x-ua-id: narrow-skills-vs-bundled-prompts
x-ua-entry-kind: personal-perspective
x-ua-category: hooks-and-skills
x-ua-author:
  display: Kawaruuu (me)
  handle: Kawaruuu3
  actor: human:Kawaruuu3
x-ua-created-at: 2026-12-28
x-ua-updated-at: 2026-12-28
x-ua-apply-to:
  - skills
  - hooks
  - plan-files
x-ua-draws-from:
  - id: emil-kowalski-composable-ui-skills
    note: Argues for small composable skills, /doctor pruning, and graduating
      frequent prompts into skills.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
  - id: theo-claude-codebase-prompts
    note: Records ten long named hunt prompts and says they can be saved as separate
      skills or as one skill that lists all ten.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/theo-claude-codebase-prompts.md
  - id: boris-cherny-how-i-use-claude-code
    note: Recommends nested verify skills per surface, plus high-level prompts
      instead of step lists.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md
x-ua-positions:
  - source: emil-kowalski-composable-ui-skills
    stance: Encode taste as small composable skills instead of one giant prompt. A
      skill that covers typography, surfaces, motion, and product thinking
      becomes the bloated prompt it was meant to replace. Frequent prompts
      should graduate into skills. As models improve, run a /doctor audit and
      cut handholding newer models no longer need.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
  - source: theo-claude-codebase-prompts
    stance: Give an agent a concrete named hunt, make it measure before it proposes,
      and have it open labeled PRs ranked by win size and risk. The How to Apply
      section says to save each prompt as its own reusable skill, or one skill
      that lists all ten, so an agent can run a named hunt against any repo.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/theo-claude-codebase-prompts.md
  - source: boris-cherny-how-i-use-claude-code
    stance: Create a skill called verify with instructions for the relevant surface,
      put it in .claude/skills/, and allow as many nested verify skills as the
      codebase needs so Claude can reach for the right one. Prompt at a high
      level, the way you would a coworker, rather than with step-by-step lists
      written for older models.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md
x-ua-tensions:
  - Emil wants each skill to stay narrow and strict. Theo's How to Apply allows
    either ten separate hunt skills or one skill that lists all ten prompts.
  - Boris wants many nested verify skills, one per surface, and also says a
    routine can start from a plain-language ask rather than a long crafted
    prompt.
  - Emil says frequent prompts should graduate into skills and obsolete
    always-do-X rules should be pruned. Theo's collected entry keeps the ten
    prompts verbatim as starting material rather than already-split skills.
x-ua-thumbnail:
  resource: /assets/thumbnails/narrow-skills-vs-bundled-prompts.png
  alt: Dithered row of four pink capsules beside a dense blue bundle of papers.
x-ua-version: 1
---

# Narrow composable skills vs bundled prompt packs

> Starting draft proposed by the assistant for the owner to edit. This is not an adopted opinion. Sources are summarized from the collected entries only.

## Sources and positions

- [`emil-kowalski-composable-ui-skills`](../collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md): Split UI taste into small composable skills such as `/ui-research`, `/emil-design-eng`, `/surfaces`, `/typography`, `/interaction-details`, `/prep-for-prod`, and `/product-thinking`. Keep each skill strict, focused, and reasoned. Run `/doctor` after a model upgrade and delete instructions the model now follows by default. Prompts from aiforui.dev/prompts are starting points; frequent ones should graduate into skills.
- [`theo-claude-codebase-prompts`](../collected/hooks-and-skills/theo-claude-codebase-prompts.md): Ten named hunts covering agent history, compute, tool-call latency, runtime performance, evals from past failures, slop, cost and wait time, stale PRs and issues, low-value tests, and CI speed. The collected How to Apply section says those prompts can live as separate skills or as one skill that lists all ten.
- [`boris-cherny-how-i-use-claude-code`](../collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md): Put a `verify` skill in `.claude/skills/` with the exact end-to-end check for that surface. Nested verify skills are allowed. Prefer coworker-style outcome prompts over step lists. Start a routine by asking Claude in plain language.

## Agreements

- Reusable agent guidance should be named and reachable, rather than rewritten from scratch on every task.
- Verification belongs in a skill or tool the agent can actually run, not only in a prompt reminder.
- Prompt and skill text should change as models change: Emil prunes handholding, and Boris says step-by-step prompts written for older models now get in the way.

## Tensions

- Skill granularity: Emil treats a multi-concern skill as the failure mode. Theo's How to Apply leaves open a single skill that lists all ten hunts.
- Prompt length: Boris wants high-level outcome prompts. Theo's collected prompts are long, specific, and include labels, ranking rules, and stop conditions.
- Packaging of Theo's material: the collected entry preserves the ten prompts verbatim. Emil's entry says frequent prompts should graduate into skills.

## Tentative stance

Proposal, not a decision: should this repo keep Emil-style narrow skills for UI taste, Boris-style nested verify skills per surface, and Theo-style named hunts as separate skills rather than one bundled pack? Or is there a case for one hunt index skill that only routes to the ten named prompts?

## Open questions for the owner

- Should Theo's ten prompts stay as collected source text until you decide how to package them?
- Do you want `/doctor`-style pruning written into this repo's own skill conventions?
