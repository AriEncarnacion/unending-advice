---
type: Personal Perspective
title: Self-checks, separate graders, and proof of work
description: Draft comparison of self-check skills, disposable verification
  tools, separate eval graders, and legal proof-of-work, with a tentative
  question about which check belongs in the agent loop versus outside it.
tags:
  - verification
  - evals
  - graders
  - citations
  - tools
status: draft
sources:
  - id: boris-cherny-how-i-use-claude-code
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md
    title: "Boris Cherny: How I Use Claude Code Today (12-Part Thread)"
  - id: emil-kowalski-composable-ui-skills
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
    title: Composable UI skills, doctor audits, and disposable tools
  - id: production-evals-and-infra
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/agent-evals/production-evals-and-infra.md
    title: Production agent evals and infrastructure
  - id: production-agent-patterns
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/legal-tech/production-agent-patterns.md
    title: Production legal agent verification and eval patterns
  - id: theo-claude-codebase-prompts
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/theo-claude-codebase-prompts.md
    title: "Theo: Claude Prompts for Codebase Improvements (10 Prompts)"
x-ua-id: verification-evals-and-proof
x-ua-entry-kind: personal-perspective
x-ua-category: agent-evals
x-ua-author:
  display: Kawaruuu (me)
  handle: Kawaruuu3
  actor: human:Kawaruuu3
x-ua-created-at: 2026-12-28
x-ua-updated-at: 2026-12-28
x-ua-apply-to:
  - code
  - skills
  - hooks
  - plan-files
x-ua-draws-from:
  - id: boris-cherny-how-i-use-claude-code
    note: Give Claude a way to check its work end-to-end through nested verify
      skills and runtime tools.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md
  - id: emil-kowalski-composable-ui-skills
    note: When prompting feels like a casino, build a small disposable preview or
      verification tool and use it.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
  - id: production-evals-and-infra
    note: Grade outcomes rather than transcripts, track pass^k, and keep a separate
      calibrated Playwright evaluator.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/agent-evals/production-evals-and-infra.md
  - id: production-agent-patterns
    note: Legal agents verify citations and quotes, emit scope notes, and grade
      long-horizon deliverables with lawyer preference.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/legal-tech/production-agent-patterns.md
  - id: theo-claude-codebase-prompts
    note: Measure before proposing, turn agent history into evals, and use a second
      agent to prove findings or ideas wrong.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/theo-claude-codebase-prompts.md
x-ua-positions:
  - source: boris-cherny-how-i-use-claude-code
    stance: It is super important that Claude has a way to test its work end-to-end,
      whether that is an iOS simulator, the Claude Chrome extension, or a Docker
      container with the service running. Results are way better if Claude can
      verify its work. The best way is a nested verify skill. Optimization
      should be combined with that same end-to-end check.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md
  - source: emil-kowalski-composable-ui-skills
    stance: When prompting feels like a casino, build a small disposable
      single-purpose preview or verification tool and use it. Disposable tools
      should stay single-purpose. Review loops can prototype several variations,
      then inspect the exact frame that feels wrong.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md
  - source: production-evals-and-infra
    stance: Grade the final environment state, not the transcript. Track consistency
      with pass^k. Run full-app sandboxed trials at thousand scale. Keep the UI
      generator separate from a calibrated Playwright evaluator. A generator
      grading its own UI is lenient; keep the evaluator separate and skeptical.
      Transcript grading is useful for debugging and should not be the primary
      score.
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/agent-evals/production-evals-and-infra.md
  - source: production-agent-patterns
    stance: "Legal agents earn trust by proving the work: verify citations and
      quotes, show what was read and skipped, grade long-horizon deliverables
      with lawyer preference, and distill context without dropping the source
      trail. A real citation can still be misattributed. Scope notes matter
      because a clean memo can hide unread files."
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/legal-tech/production-agent-patterns.md
  - source: theo-claude-codebase-prompts
    stance: "Make the agent measure what happens today before it proposes anything:
      no number, no theory. Turn recurring agent failures into evals that still
      fail the way they did in real usage, then iterate on prompts, skills, and
      tools. In the slop audit, give every finding to a second agent whose job
      is to prove the code is needed. In the cost-and-performance hunt, have a
      separate agent try to prove each idea wrong before any work starts."
    resource: https://github.com/AriEncarnacion/unending-advice/blob/main/collected/hooks-and-skills/theo-claude-codebase-prompts.md
x-ua-tensions:
  - Boris wants Claude to verify its own work through skills and runtime tools.
    The production evals entry says a generator grading its own UI is lenient
    and the evaluator should stay separate and skeptical.
  - Emil's disposable tools are single-purpose previews for UI work. Production
    evals ask for outcome graders, repeated trials, and sandboxed full-app runs.
    Legal verification adds citation, quote, and scope checks that UI previews
    do not cover.
  - Theo's hunts ask the working agent to measure and, in some prompts, to use a
    second agent as a skeptic. The evals entry still prefers grading what the
    agent produced over requiring a specific tool-call path, and it isolates
    trials from shared state.
x-ua-thumbnail:
  resource: /assets/thumbnails/verification-evals-and-proof.png
  alt: Dithered blue ink drawing of a machined part in a tray, set apart from an
    inspection gauge and a stamp, beside a sealed evidence folder highlighted in
    pink.
  page-asset: asset:perspective-verification.png
x-ua-version: 1
---

# Self-checks, separate graders, and proof of work

> Starting draft proposed by the assistant for the owner to edit. This is not an adopted opinion. Sources are summarized from the collected entries only.

## Sources and positions

- [`boris-cherny-how-i-use-claude-code`](../collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md): Verification is the tip that is still as relevant as a year ago. Claude should spot bugs, test edge cases, and fix visual inconsistencies by checking the running work. Pair optimization and bug-fix skills with that same verify loop.
- [`emil-kowalski-composable-ui-skills`](../collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md): Build small disposable preview or verification tools instead of prompting endlessly. For UI architecture work, list which disposable tool will verify the result, such as a token preview, animation scrubber, or layout-shift recorder.
- [`production-evals-and-infra`](../collected/agent-evals/production-evals-and-infra.md): Grade outcomes such as DB rows, files, or DOM state. Record `pass^k` across repeated trials. Split capability suites from regression suites. Keep the UI generator separate from a few-shot calibrated Playwright evaluator grading design quality, craft, and functionality. Shared sandbox state inflates or correlates failures.
- [`production-agent-patterns`](../collected/legal-tech/production-agent-patterns.md): Verify citations, quotes, and pin cites before a lawyer sees the draft. Persist a review record with sources. Emit a scope note of files read, searched, and skipped. Distinguish fabrication from misattribution. Long-horizon evals grade the deliverable and the citation record together.
- [`theo-claude-codebase-prompts`](../collected/hooks-and-skills/theo-claude-codebase-prompts.md): Require before-and-after numbers. Recreate past agent failures in an eval that includes skills, tools, system prompt, and agent docs, confirm they still fail, then iterate. Preserve agent history for at least 6 months so later audits have something to read.

## Agreements

- Unchecked generation is weaker than generation plus a check. Boris, Emil, Theo, the evals brief, and the legal brief all require some form of verification or measurement.
- The check should inspect the result: running UI, measured numbers, environment state, citations, or scope of files read.
- Debugging traces can still be useful. The evals entry says transcript grading is useful for debugging and should not be the primary score. Theo's history-to-evals prompt starts from real failure cases.

## Tensions

- Who grades: Boris gives Claude the verify skill so it can check its own work. Production evals keep a separate skeptical evaluator because a generator grading its own UI is lenient.
- What counts as proof: Emil's tools preview UI. Production evals grade environment outcomes and `pass^k`. Legal work also needs citation verification and a scope note of unread files.
- In-loop skepticism vs later evals: Theo puts measurement and a second skeptical agent inside the hunt. The evals brief isolates trials, grades outcomes, and prefers not to require a specific tool-call path.

## Tentative stance

Proposal, not a decision: should this repo treat Boris-style verify skills and Emil-style disposable tools as in-loop checks that help an agent finish the work, while quality claims rely on separate outcome graders, and high-stakes research adds citation and scope verification? Or do you want one verification standard across UI, evals, and legal work?

## Open questions for the owner

- When Claude verifies its own UI, do you still want a separate evaluator before treating the result as done?
- Should legal-style scope notes and citation checks stay in `legal-tech`, or become a general proof-of-work rule for other agents too?
