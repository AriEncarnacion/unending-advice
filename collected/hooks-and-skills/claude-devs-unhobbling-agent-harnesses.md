---
type: Collected Advice
title: "ClaudeDevs: Unhobbling agent harnesses by removing outdated structure"
description: Harness guardrails built for weaker models become ceilings for stronger ones; replace rigid rules, narrow overlapping tools, emphasis boosters, and fixed sub-agent roles with clear goals, general tools, and prompt/harness audits.
resource: https://claude.dev/blog/unhobbling-agent-harnesses/
tags:
  - agent-harness
  - claude-code
  - prompting
  - tool-design
  - multi-agent
  - verification
status: stable
sources:
  - id: claude-blog-unhobbling
    resource: https://claude.dev/blog/unhobbling-agent-harnesses/
    title: Unhobbling agent harnesses
    author: org:Anthropic
    x-ua-published-at: 2026-12-08
  - id: x-2130377920824877172
    resource: https://x.com/ClaudeDevs/status/2130377920824877172
    title: ClaudeDevs (@ClaudeDevs) on X
    author: human:ClaudeDevs
    x-ua-post-id: "2130377920824877172"
    x-ua-published-at: 2026-12-08T19:04:11.000Z
    x-ua-author-id: "2024518793679294464"
    x-ua-conversation-id: "2130377920824877172"
x-ua-id: claude-devs-unhobbling-agent-harnesses
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: ClaudeDevs (@ClaudeDevs)
  handle: ClaudeDevs
  x_user_id: "2024518793679294464"
  actor: human:ClaudeDevs
x-ua-posted-at: 2026-12-08T19:04:11.000Z
x-ua-posted-at-basis: x-2130377920824877172
x-ua-latest-source-at: 2026-12-08T19:04:11.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
  - hooks
  - plan-files
x-ua-why:
  summary: Rules, narrow tools, and rigid multi-agent orchestration written for earlier models lock in suboptimal workflows as models improve; replacing them with general tools, goal-oriented guidance, and real resource signals cut benchmark cost ~23% while raising accuracy.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/claude-devs-unhobbling-agent-harnesses.png
  alt: Dithered blue ink drawing of opened rusty padlocks and cut leather harness straps on the left beside a pink-highlighted Swiss army multi-tool and brass compass on the right.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2130377920824877172
    posted-at: 2026-12-08T19:04:11.000Z
    recorded-at: 2026-12-30
    author: human:ClaudeDevs
    why: Rules, narrow tools, and rigid multi-agent orchestration written for earlier models lock in suboptimal workflows as models improve; replacing them with general tools, goal-oriented guidance, and real resource signals cut benchmark cost ~23% while raising accuracy.
x-ua-relations:
  - type: see_also
    id: eric-zakariasson-agent-harness-token-efficiency
    path: /hooks-and-skills/eric-zakariasson-agent-harness-token-efficiency.md
    note: Parallel production guidance from Cursor on removing outdated guardrails and offloading narrow tools
---

# ClaudeDevs: Unhobbling agent harnesses by removing outdated structure

Sources:

- [Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/) — Anthropic / ClaudeDevs engineering blog, Dec 8, 2026
- [ClaudeDevs (@ClaudeDevs) on X](https://x.com/ClaudeDevs/status/2130377920824877172) — Dec 8, 2026

## Why it works

**Scaffolding for older models becomes a ceiling for newer ones.** Pre-decided rules (like "avoid comments by default") fail when a codebase legitimately uses detailed docstrings, whereas telling Claude to match surrounding comment density, naming, and idiom lets it adapt to context. Similarly, in Anthropic's Fermat's Last Theorem formalization, replacing a rigid multi-agent coordination platform (`Prove2Me`) with general tools (`git` + a shared SQL database) let the lead agent design its own coordination tables—finishing faster in one-third of the output tokens.

**Measured impact.** Across eight injected anti-patterns (five prompt, three harness) on Anthropic's support-desk benchmark, running the audit commands reduced cost per ticket by ~23% while raising accuracy ~0.8 points.

## Core Guidelines

- **Verification:** Check finished work against clear completion criteria, return specific failure details, and cap retries. Drop redundant verification lectures and intermediate quality-review steps.
- **Effort:** Use the effort parameter instead of emphasis boosters (`IMPORTANT`, `MUST`, `CRITICAL`) or scripted reasoning steps. If output looks shallow, raise effort before adding prompt instructions.
- **Process guidance:** State the goal, why it matters, and completion criteria. Avoid prescribing step-by-step order unless order truly matters; for rules you keep, explain *when* they apply and *why*.
- **Tool design:** Prefer general tools with simple interfaces (shell, SQL) over overlapping single-purpose tools. Keep narrow tools only to enforce a hard boundary or where testing proves value.
- **Multi-agent:** Explain when sub-agent delegation is worthwhile; avoid mandatory delegation and fixed org-chart sub-agent roles—let Claude partition work by context needs.
- **Resource signals & unattended reporting:** Show real time/token limits so Claude can plan around them, and in unattended runs give Claude a dedicated tool to report harness/environment problems (missing files, broken credentials, silent tool failures).

## Audit Commands

```bash
# In Claude Code (CLAUDE.md and skills):
/doctor prompt-audit

# For custom Claude Platform harnesses:
/claude-api prompt-audit
/claude-api harness-audit
```

## How to Apply

- **Skills / Hooks:** Run `/doctor prompt-audit` periodically after major model upgrades and validate before/after on your own evals.
- **Plan files:** Compare alongside [Cursor: Optimize agent harness token efficiency](/hooks-and-skills/eric-zakariasson-agent-harness-token-efficiency.md) — both teams converged on deleting outdated commands and preferring general, discoverable tools.
