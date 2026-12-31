---
type: Personal Perspective
title: High-level prompts, prescribed hunts, and verification loops
description: Draft comparison of Boris, Theo, and Emil on prompt specificity and
  verification, with a tentative question about when this repo should use
  high-level outcomes versus prescribed hunts.
tags:
  - prompts
  - verification
  - claude-code
  - skills
  - tools
status: draft
sources:
  - id: boris-cherny-how-i-use-claude-code
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md
    title: "Boris Cherny: How I Use Claude Code Today (12-Part Thread)"
  - id: theo-claude-codebase-prompts
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/theo-claude-codebase-prompts.md
    title: "Theo: Claude Prompts for Codebase Improvements (10 Prompts)"
  - id: emil-kowalski-composable-ui-skills
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
    title: Composable UI skills, doctor audits, and disposable tools
x-ua-id: prompting-style-and-verification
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
  - id: boris-cherny-how-i-use-claude-code
    note: High-level coworker prompts, end-to-end verification skills, auto mode,
      and optimization paired with those checks.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md
  - id: theo-claude-codebase-prompts
    note: Long prescribed hunt prompts that require measurement, ranked PRs,
      check-in loops, and approval gates.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/theo-claude-codebase-prompts.md
  - id: emil-kowalski-composable-ui-skills
    note: Composable skills, pruning of handholding as models improve, and
      disposable preview or verification tools when prompting feels like a
      casino.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
x-ua-positions:
  - source: boris-cherny-how-i-use-claude-code
    stance: Give Claude a high-level prompt the way you would a coworker. Give
      Claude a way to test its work end-to-end, ideally through nested verify
      skills. Combine optimization with that same end-to-end check. Use auto
      mode so long-running work is not gated on repeated yes clicks. Ask for a
      bigger version of the last task as models improve.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md
  - source: theo-claude-codebase-prompts
    stance: Give an agent a concrete codebase-improvement hunt, make it measure
      before it proposes, and have it open labeled PRs ranked by size of win and
      level of risk. Several prompts prescribe workflows, subagent counts,
      before-and-after numbers, check-in loops every 1-2 hours, and human
      approval for closing PRs or merging billing, auth, migration, or
      data-deletion changes.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/theo-claude-codebase-prompts.md
  - source: emil-kowalski-composable-ui-skills
    stance: Encode taste as small composable skills instead of one giant prompt. As
      models improve, audit and prune handholding. When prompting feels like a
      casino, build a small disposable preview or verification tool and use it.
      Review loops can prototype several variations, then inspect the exact
      frame that feels wrong.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
x-ua-tensions:
  - Boris says older models needed step-by-step prompts and careful monitoring,
    and that current models should get coworker-style outcome prompts. Theo's
    collected prompts are highly prescribed hunts with labels, ranking, and
    follow-up messages.
  - Emil says to prune handholding that newer models no longer need. Theo's
    prompts keep detailed process instructions, including measure-before-propose
    and a second agent whose job is to prove an idea wrong.
  - Boris wants Claude to verify its own work through skills and simulators.
    Emil wants a separate disposable preview or verification tool when prompting
    is unreliable. Both value verification, but they place the check in
    different artifacts.
x-ua-thumbnail:
  resource: /assets/thumbnails/prompting-style-and-verification.png
  alt: Dithered blank card, a laptop under a magnifying glass, and a pink loupe.
x-ua-version: 1
---

# High-level prompts, prescribed hunts, and verification loops

> Starting draft proposed by the assistant for the owner to edit. This is not an adopted opinion. Sources are summarized from the collected entries only.

## Sources and positions

- [`boris-cherny-how-i-use-claude-code`](../collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md): Verification is the tip Boris says is still as relevant as a year ago. Claude should be able to test end-to-end with a simulator, Chrome click-through, Docker service, or similar. Optimization without that check is weaker. Prompts should name the outcome, not the step list. There is no one-size-fits-all setup.
- [`theo-claude-codebase-prompts`](../collected/hooks-and-skills/theo-claude-codebase-prompts.md): The ten prompts ask for named hunts, measurement before proposals, labeled PRs, ranking by win size and risk, and in several cases a second agent or check-in loop. The cost-and-performance prompt says to merge easy wins with no downside, while billing, auth, migrations, or deleting data wait for a person. The CI prompt says not to auto-merge low-risk wins until permission is given.
- [`emil-kowalski-composable-ui-skills`](../collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md): Keep skills narrow. Prune obsolete always-do-X rules after a model upgrade. Disposable tools should stay single-purpose; Theme Lab is useful because it previews tokens, not because it is a second app.

## Agreements

- Better results depend on a way to check the work, whether that is a verify skill, a disposable preview tool, or measured before-and-after numbers.
- Model capability changes over time, so a prompting style that worked earlier may need to be revisited.
- Large or risky actions still have a human gate in Theo's prompts, and Boris still wants a human in the loop on key architectural decisions for whole-system work.

## Tensions

- Specificity: Boris treats step-by-step prompting as a leftover from older models. Theo's collected prompts specify process, labels, ranking, and follow-up text.
- Handholding: Emil wants `/doctor` to cut instructions newer models follow by default. Theo's hunts keep explicit measurement and adversarial-check steps.
- Where verification lives: Boris puts it in nested verify skills and runtime tools. Emil puts it in a small disposable preview or verification tool when prompting feels unreliable.

## Tentative stance

Proposal, not a decision: should day-to-day work in this repo use Boris-style high-level outcomes plus a verify skill, while named improvement hunts keep Theo-style measurement, labels, and approval gates? And should UI taste work follow Emil by moving repeated checks into a disposable preview tool rather than a longer prompt?

## Open questions for the owner

- Which of Theo's prescribed steps do you still want even if a model can follow a shorter outcome prompt?
- Do you want verify skills, disposable preview tools, or both as the default check for UI work?
