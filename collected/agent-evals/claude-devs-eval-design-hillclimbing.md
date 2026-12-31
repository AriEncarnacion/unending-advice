---
type: Collected Advice
title: "ClaudeDevs: Automating eval design and hillclimbing without fooling yourself"
description: Principles and Claude Code workflows (/claude-api build-eval and /claude-api hillclimb) for building production-mirrored evals with low variance and iteratively optimizing prompts, skills, or model/effort choices against a held-out test set to catch overfitting and broken graders.
resource: https://claude.dev/blog/automating-eval-design-and-hillclimbing/
tags:
  - evals
  - hillclimbing
  - overfitting
  - prompts
  - skills
  - cost-optimization
status: stable
sources:
  - id: x-2132891939620225367
    resource: https://x.com/ClaudeDevs/status/2132891939620225367
    title: ClaudeDevs (@ClaudeDevs) on X — building evals and hillclimbing in Claude Code
    author: human:ClaudeDevs
    x-ua-post-id: "2132891939620225367"
    x-ua-published-at: 2026-12-15T17:34:00.000Z
    x-ua-author-id: "2024518793679294464"
    x-ua-conversation-id: "2132891939620225367"
  - id: x-2132891940001849471
    resource: https://x.com/ClaudeDevs/status/2132891940001849471
    title: ClaudeDevs (@ClaudeDevs) thread reply — /claude-api build-eval and hillclimb
    author: human:ClaudeDevs
    x-ua-post-id: "2132891940001849471"
    x-ua-published-at: 2026-12-15T17:34:00.000Z
    x-ua-author-id: "2024518793679294464"
    x-ua-conversation-id: "2132891939620225367"
  - id: claude-blog-eval-hillclimbing
    resource: https://claude.dev/blog/automating-eval-design-and-hillclimbing/
    title: "Automating eval design and hillclimbing with Claude"
    author: human:Lance-Martin
    x-ua-author-name: Lance Martin
    x-ua-published-at: 2026-09-28
x-ua-id: claude-devs-eval-design-hillclimbing
x-ua-entry-kind: collected
x-ua-category: agent-evals
x-ua-author:
  display: ClaudeDevs (@ClaudeDevs)
  handle: ClaudeDevs
  x_user_id: "2024518793679294464"
  actor: human:ClaudeDevs
x-ua-posted-at: 2026-12-15T17:34:00.000Z
x-ua-posted-at-basis: x-2132891939620225367
x-ua-latest-source-at: 2026-12-15T17:34:00.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - skills
  - hooks
  - code
x-ua-why:
  summary: Automated optimization easily fools teams when evals sample one model's failure fingerprint, suffer high run-to-run noise, or leak benchmark quirks into the harness; enforcing four eval properties, splitting train/test cases, checking noise floors before climbing, and auditing stalled failures turns hillclimbing into a disciplined way to boost accuracy or cut cost by 5x without overfitting.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/claude-devs-eval-design-hillclimbing.png
  alt: Dithered blue ink drawing of a stepped contour ridge with a pink-highlighted surveyor's flag at the summit beside a plumb bob and split-tray balance scale.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2132891939620225367
    posted-at: 2026-12-15T17:34:00.000Z
    recorded-at: 2026-12-30
    author: human:ClaudeDevs
    why: Disciplined eval design (production tasks, model scaling, passable headroom, low variance) paired with train/test split hillclimbing prevents benchmark overfitting and catches broken graders automatically.
x-ua-relations:
  - type: see_also
    id: claude-devs-approvals-outcome-based-review
    path: /agent-evals/claude-devs-approvals-outcome-based-review.md
    note: Outcome-based code review evals built from past PR bugs using /eval-builder
  - type: see_also
    id: claude-devs-unhobbling-agent-harnesses
    path: /hooks-and-skills/claude-devs-unhobbling-agent-harnesses.md
    note: Companion Anthropic guidance on auditing harnesses and removing obsolete scaffolding
---

# ClaudeDevs: Automating eval design and hillclimbing without fooling yourself

Sources:

- [ClaudeDevs (@ClaudeDevs) on X](https://x.com/ClaudeDevs/status/2132891939620225367) — Dec 15, 2026
- [Automating eval design and hillclimbing with Claude](https://claude.dev/blog/automating-eval-design-and-hillclimbing/) — Lance Martin, Anthropic

## Why it works

- Evals only guide real improvement when they satisfy four properties:
  1. **Tasks mirror production** rather than whatever is easy to generate or grade.
  2. **Stronger models and higher effort score higher** — if they don't, ambiguous tasks or a miscalibrated grader are hiding the signal.
  3. **"Passable" headroom at the frontier** — top models should score well below 100%, yet every task must be unambiguous enough that two domain experts agree on the verdict.
  4. **Low run-to-run variance** — clean environments (no leftover files or git state) and deterministic or well-calibrated graders.
- **Avoid adversarial sampling**: picking cases solely because today's model fails them measures one model's jagged failure fingerprint rather than what is intrinsically hard or valuable. Pick hard cases because a human can explain *why* they are hard, anchored in production transcripts, bug reports, or hand-written cases (not blindly from user traffic, which skews easy).
- **Prevent overfitting during hillclimbing**: splitting cases into a readable `train` set and a held-out `test` set, never pasting failing examples into the prompt, and keeping answers structurally out of reach stops the optimizer from leaking benchmark quirks into your harness.

## The Two Workflows (`/claude-api build-eval` & `/claude-api hillclimb`)

1. **`/claude-api build-eval`**:
   - Samples inputs in priority order: (1) production transcripts, (2) bug reports/tickets, (3) 5–10 hand-written cases, (4) codebase-synthesized cases — and pauses on a generated local review page for human confirmation.
   - Picks the cheapest valid grader: programmatic checks first (exact match, schema, tests), or an LLM-as-judge using **checkable claims** (not a 1–5 scale) and a different model than the one under test, validated by human inspection of sample graded transcripts.
2. **`/claude-api hillclimb`**:
   - Works best on cheap, attributable, well-scoped surfaces (system prompts, skills, tool descriptions, model/effort choice). Even on saturated evals, **cost at parity** is a high-leverage objective.
   - Checks that eval noise is smaller than the target improvement before starting; each round reads `train` transcripts, makes one root-cause patch, and reverts automatically if `train` rises while `test` stays flat (overfitting) or regresses.
   - When scores stall for 2–3 rounds, buckets remaining failures by root cause — often uncovering flawed graders or contradictory task wording (e.g., an internal skill eval climbed from 66% to ~88%, and a customer-support benchmark jumped from 74.4% on Opus 4.8 high at 4.6¢/ticket to 90.5% held-out on Sonnet 5 low at 1¢/ticket).

## How to Apply

- Always hold out a `test` split (~30%) before running any automated prompt or skill optimizer, and revert any patch that moves `train` without moving `test`.
- Read a handful of graded transcripts before trusting any new LLM-as-judge, and treat tasks that never budge across rounds as a strong signal to inspect the grader or task spec rather than forcing another prompt hack.
- When accuracy is already high, hillclimb on cost: audit out unnecessary tool rituals and scratchpads, test lower effort, and step down a model tier while holding held-out accuracy flat.
