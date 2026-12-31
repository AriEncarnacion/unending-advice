---
type: Collected Advice
title: "ClaudeDevs: Claude Approvals and building code-review evals from real incidents"
description: When PR volume doubles every 45 days, AI review comments alone don't unblock shipping if humans still approve every PR; pair deterministic policy files, observe mode, and risk classifiers with evals built from real user-impact outcomes (incidents, reverts, fix-forwards) rather than subjective review comments.
resource: https://claude.dev/blog/our-prs-doubled-every-45-days/
tags:
  - code-review
  - approvals
  - evals
  - ci
  - agents
  - governance
status: stable
sources:
  - id: claude-blog-prs-doubled
    resource: https://claude.dev/blog/our-prs-doubled-every-45-days/
    title: "Our PRs doubled every 45 days. Here's how code review kept up."
    author: human:Mohamed-Hegazy
    x-ua-author-name: Mohamed Hegazy
    x-ua-published-at: 2026-12-08
  - id: x-2131114528100237504
    resource: https://x.com/ClaudeDevs/status/2131114528100237504
    title: ClaudeDevs (@ClaudeDevs) thread on Claude Approvals
    author: human:ClaudeDevs
    x-ua-post-id: "2131114528100237504"
    x-ua-published-at: 2026-12-10T19:51:12.000Z
    x-ua-author-id: "2024518793679294464"
    x-ua-conversation-id: "2131114528100237504"
  - id: claude-docs-approvals
    resource: https://code.claude.com/docs/en/approvals-setup
    title: Claude Approvals setup docs
    author: org:Anthropic
    x-ua-published-at: 2026-12-10
  - id: x-2132635379463537078
    resource: https://x.com/ClaudeDevs/status/2132635379463537078
    title: ClaudeDevs (@ClaudeDevs) thread on /eval-builder for code review evals
    author: human:ClaudeDevs
    x-ua-post-id: "2132635379463537078"
    x-ua-published-at: 2026-12-15T00:34:31.000Z
    x-ua-author-id: "2024518793679294464"
    x-ua-conversation-id: "2132635379463537078"
x-ua-id: claude-devs-approvals-outcome-based-review
x-ua-entry-kind: collected
x-ua-category: agent-evals
x-ua-author:
  display: ClaudeDevs (@ClaudeDevs)
  handle: ClaudeDevs
  x_user_id: "2024518793679294464"
  actor: human:ClaudeDevs
x-ua-posted-at: 2026-12-10T19:51:12.000Z
x-ua-posted-at-basis: x-2131114528100237504
x-ua-latest-source-at: 2026-12-15T00:34:32.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - plan-files
  - hooks
  - code
x-ua-why:
  summary: Adding an AI code reviewer alone still leaves humans as the merge bottleneck (and pushes teams into rubber-stamping); deterministic approval policies with risk classifiers, observe-mode rollout, and evals grounded in real user-impact incidents cut Anthropic's revert rate by ~2/3 while landing 7x more changes.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/claude-devs-approvals-outcome-based-review.png
  alt: Dithered blue ink drawing of a pink-highlighted brass railroad switch lever sorting blueprints onto an open express track and a twin-padlock vault gate beside a tally counter.
x-ua-version: 2
x-ua-revisions:
  - version: 1
    type: create
    source: x-2131114528100237504
    posted-at: 2026-12-10T19:51:12.000Z
    recorded-at: 2026-12-30
    author: human:ClaudeDevs
    why: Adding an AI code reviewer alone still leaves humans as the merge bottleneck (and pushes teams into rubber-stamping); deterministic approval policies with risk classifiers, observe-mode rollout, and evals grounded in real user-impact incidents cut Anthropic's revert rate by ~2/3 while landing 7x more changes.
  - version: 2
    type: update
    source: x-2132635379463537078
    posted-at: 2026-12-15T00:34:31.000Z
    recorded-at: 2026-12-30
    author: human:ClaudeDevs
    why: Automated the outcome-based code-review eval loop with /eval-builder in Claude Code, which mines git history for bug-introducing PRs plus matched healthy PRs to measure Recall and Noise on /code-review, REVIEW.md rules, and Claude Approvals classifiers before team rollout.
    snapshot: /history/claude-devs-approvals-outcome-based-review/v1.md
x-ua-relations:
  - type: see_also
    id: claude-devs-eval-design-hillclimbing
    path: /agent-evals/claude-devs-eval-design-hillclimbing.md
    note: General Claude Code eval design and hillclimbing methodology (/claude-api build-eval & hillclimb)
  - type: see_also
    id: claude-devs-unhobbling-agent-harnesses
    path: /hooks-and-skills/claude-devs-unhobbling-agent-harnesses.md
    note: Companion Anthropic engineering guidance on calibrating agent harnesses with evals
  - type: see_also
    id: poteto-determinism-over-software-factory
    path: /agent-evals/poteto-determinism-over-software-factory.md
    note: Shared principle of deterministic policy/CI gates backed by outcome evals
---

# ClaudeDevs: Claude Approvals and building code-review evals from real incidents

Sources:

- [Our PRs doubled every 45 days. Here's how code review kept up.](https://claude.dev/blog/our-prs-doubled-every-45-days/) — Mohamed Hegazy, Anthropic, Dec 8, 2026
- [ClaudeDevs (@ClaudeDevs) setup thread](https://x.com/ClaudeDevs/status/2131114528100237504) — Dec 10, 2026
- [Claude Approvals setup docs](https://code.claude.com/docs/en/approvals-setup)

## Why it works

**AI review comments without tunable approval policies don't clear the bottleneck.** A Harvard study of 655 firms found coding agents raised PR volume *and* increased time-to-approval even though 79% already used AI code review. If a human must still approve every PR, teams either build multi-week backlogs or devolve into Slack "stamp channels."

**Build review evals from user-impact outcomes, never from review comments.** Anthropic first tried evaluating reviewers against historical code-review comments, which failed because comments are subjective, inconsistent, and non-exhaustive. Instead, they built an eval set from 12 months of objective user-impact outcomes:
- Production incidents traced to the causing PR
- Trending/multi-reaction public GitHub issues
- All reverts and fix-forward regression PRs
- Canary release promotion blockers

Optimizing Code Review on that dataset reached **~80% real-incident catch rate**, and across June–October Anthropic landed **7× more changes** while cutting its **revert rate by ~2/3**.

**Intent-aware reapproval eliminates review fatigue.** Rather than dismissing human approval on every subsequent push, Claude Approvals checks whether new commits stayed within the reviewer's requested changes or introduced new risk/scope—so an engineer can approve with comments and not re-review minor follow-ups.

## Rollout Pattern

1. **Start with a policy file in `observe` mode** (drafted from `CODEOWNERS` if you have one) to see what it would decide on real PRs before enforcing.
2. **Add path-specific rules:** e.g., default PRs need 2 people, `payments/` always requires a payments-team reviewer and Claude can only comment, never approve.
3. **Add a risk classifier prompt:** allow low-risk PRs that pass Code Review to skip a second human approver while high-risk paths stay strictly human-gated.

## Update (Dec 15, 2026): Automating PR bug evals with `/eval-builder`

- Anthropic shipped `/eval-builder` in Claude Code (public beta) to automate building these exact outcome-based evals directly from a repository's git history.
- **How it works:** Running `/eval-builder` scans git history for past fixes and reverts, traces them back to the PRs that introduced the bugs, selects clear bug cases, and pairs them with a matched set of similar healthy PRs.
- **Recall + Noise loop:** It runs `/code-review` (or Claude Approvals classifiers) across both buggy and healthy PRs and reports **Recall** (e.g., 8 of 10 known bugs caught) alongside **Noise** (comments per healthy PR). When a real bug is missed, you add a rule to `REVIEW.md` and re-run the eval to verify the rule improved recall without inflating noise before rolling out to the team.

## How to Apply

- **Plan files / Evals:** Build code-review and agent-QA evals from historical reverts, incidents, and fix-forwards rather than human review comments.
- **Hooks / CI:** Roll out any automated approval or CI gate in `observe` mode first against live PR traffic before enforcing.
