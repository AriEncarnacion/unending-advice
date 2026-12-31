---
type: Collected Advice
title: "ClaudeDevs: Rethinking Claude Code best practices for long-running sessions"
description: "As models improve and sessions run longer autonomously, best practices move out of the prompt and into the repo setup: strip stale CLAUDE.md instructions, use auto mode plus deterministic deny rules, sandbox shell commands and run long jobs in the cloud, enforce checks in a capped on-stop hook and CODEOWNERS-protected CI, and have a fresh Claude session review every PR first."
resource: https://claude.dev/blog/rethinking-claude-code-best-practices/
tags:
  - agent-harness
  - claude-code
  - hooks
  - sandboxing
  - ci
  - code-review
status: stable
sources:
  - id: x-2133677663692947473
    resource: https://x.com/ClaudeDevs/status/2133677663692947473
    title: ClaudeDevs (@ClaudeDevs) on X — rethinking Claude Code best practices
    author: human:ClaudeDevs
    x-ua-post-id: "2133677663692947473"
    x-ua-published-at: 2026-12-17T21:36:11.000Z
    x-ua-author-id: "2024518793679294464"
    x-ua-conversation-id: "2133677663692947473"
  - id: claude-blog-rethinking-best-practices
    resource: https://claude.dev/blog/rethinking-claude-code-best-practices/
    title: "Rethinking Claude Code best practices"
    author: human:Lydia-Hallie
    x-ua-author-name: Lydia Hallie
    x-ua-published-at: 2026-12-16
x-ua-id: claude-devs-rethinking-long-session-best-practices
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: ClaudeDevs (@ClaudeDevs)
  handle: ClaudeDevs
  x_user_id: "2024518793679294464"
  actor: human:ClaudeDevs
x-ua-posted-at: 2026-12-17T21:36:11.000Z
x-ua-posted-at-basis: x-2133677663692947473
x-ua-latest-source-at: 2026-12-17T21:36:11.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - hooks
  - plan-files
  - skills
  - code
x-ua-why:
  summary: "When sessions run autonomously for hours, humans can no longer steer every turn or read every line; shifting control from prose prompts into the harness and environment (auto mode, deterministic deny rules, sandboxes/cloud isolation, capped on-stop verification hooks, CODEOWNERS-protected CI, and fresh-context PR reviewers) keeps long sessions safe and trustworthy without micromanagement."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/claude-devs-rethinking-long-session-best-practices.png
  alt: Dithered blue ink drawing of a mechanical circular relay track with three test checkpoints and a pink-highlighted spring-loaded stop-hook latch guarding the exit lock.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2133677663692947473
    posted-at: 2026-12-17T21:36:11.000Z
    recorded-at: 2026-12-30
    author: human:ClaudeDevs
    why: Long-running autonomous sessions break manual human-in-the-loop steering; moving safety and verification into deny rules, sandboxes, stop hooks, protected CI, and fresh-context PR review preserves trust at scale.
x-ua-relations:
  - type: see_also
    id: claude-devs-approvals-outcome-based-review
    path: /agent-evals/claude-devs-approvals-outcome-based-review.md
    note: Outcome-based PR review and approval policies for high-volume agent PRs
  - type: see_also
    id: eric-zakariasson-agent-sdlc-prompt
    path: /hooks-and-skills/eric-zakariasson-agent-sdlc-prompt.md
    note: Companion framework for moving constraints out of prose into environment, lints, and CI
---

# ClaudeDevs: Rethinking Claude Code best practices for long-running sessions

Sources:

- [ClaudeDevs (@ClaudeDevs) on X](https://x.com/ClaudeDevs/status/2133677663692947473) — Dec 17, 2026
- [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/) — Lydia Hallie, Anthropic, Dec 16, 2026

## Why it works

- Older workflows relied on humans staying in the loop to steer, approve, say no, and verify every edit. Newer models run longer and smarter, so each responsibility shifts from prompt prose into the repository setup:
  - **Steering → The model:** Trim `CLAUDE.md` down to what cannot be inferred from the code (plus the command to run tests). Delete folder tours and all-caps boilerplate written for older models.
  - **Approving → Auto mode:** A separate classifier evaluates commands instead of forcing manual approval on every step; remove stale allowlists and tell auto mode what you trust.
  - **Saying no → Deny rules + Sandbox + Cloud:** Deny rules enforce deterministic blocks on irreversible actions, but a deny rule only inspects the *command string* (e.g., `npm test` looks harmless even if a compromised package reads `.env`). Sandboxing restricts what shell commands can reach, and running long sessions in cloud environments isolates files, MCP servers, and hooks from your local machine.
  - **Checking → Tests + Stop hook + Protected CI + Fresh PR reviewer:** Write tests first, let Claude run the app, enforce checks in `.claude/hooks/on-stop.sh` (gated to cloud sessions with a 3-try cap so it cannot loop forever), protect CI/hook files via `.github/CODEOWNERS`, and have a *separate, fresh-context* Claude session review every PR first.
  - **Starting → Orchestration:** Let one session kick off parallel sessions or trigger them from schedules and events.

## The Capped Cloud `on-stop.sh` Pattern

- Gate the hook to remote/cloud runs (`[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0`) so interactive local sessions stay nimble.
- Run `scripts/check.sh`; if it passes, clear the retry counter and exit `0`.
- If it fails, increment a counter (stopping after 3 tries to avoid infinite burn) and feed the failure output back so Claude fixes the break before finishing.

## How to Apply

- Audit your `CLAUDE.md` and strip anything the agent can read directly from the repo; keep only non-obvious invariants and exact test/check commands.
- Pair auto mode with explicit deny rules for irreversible actions, protect `.github/workflows` and `.claude/hooks` in `CODEOWNERS`, and add a 3-try capped `on-stop.sh` hook for autonomous cloud sessions.
