---
type: Collected Advice
title: "Cursor: Optimize agent harness token efficiency by changing what the harness sends"
description: Lower price-weighted token cost per completed task by trimming static prompts into plain definitions, offloading low-frequency tool schemas, and fixing cache prefix layout—never by telling the model to conserve tokens.
resource: https://x.com/ericzakariasson/status/2102853511637774551
tags:
  - agent-harness
  - token-efficiency
  - prompt-caching
  - tool-offloading
  - system-prompts
  - cursor
status: stable
sources:
  - id: x-2102853511637774551
    resource: https://x.com/ericzakariasson/status/2102853511637774551
    title: Eric Zakariasson (@ericzakariasson) on X
    author: human:ericzakariasson
    x-ua-post-id: "2102853511637774551"
    x-ua-published-at: 2026-09-23T20:12:00.000Z
    x-ua-author-id: "505835394"
    x-ua-conversation-id: "2102853511637774551"
x-ua-id: eric-zakariasson-agent-harness-token-efficiency
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: Eric Zakariasson (@ericzakariasson)
  handle: ericzakariasson
  x_user_id: "505835394"
  actor: human:ericzakariasson
x-ua-posted-at: 2026-09-23T20:12:00.000Z
x-ua-posted-at-basis: x-2102853511637774551
x-ua-latest-source-at: 2026-09-23T20:12:00.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
  - hooks
  - plan-files
x-ua-why:
  summary: Telling a model to conserve tokens makes it quit on ambitious tasks; real savings come from measuring price-weighted cost per task, stripping old guardrails, offloading rarely used tools, and keeping the cached prefix byte-identical.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/eric-zakariasson-agent-harness-token-efficiency.png
  alt: Dithered blue ink drawing of a brass balance scale weighed down by bloated paper scrolls beside a pink-highlighted mechanical carburetor nozzle, a tidy stack of punched cards, and a pocket stopwatch.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2102853511637774551
    posted-at: 2026-09-23T20:12:00.000Z
    recorded-at: 2026-12-30
    author: human:ericzakariasson
    why: Telling a model to conserve tokens makes it quit on ambitious tasks; real savings come from measuring price-weighted cost per task, stripping old guardrails, offloading rarely used tools, and keeping the cached prefix byte-identical.
---

# Cursor: Optimize agent harness token efficiency by changing what the harness sends

Sources:

- [Eric Zakariasson (@ericzakariasson) on X](https://x.com/ericzakariasson/status/2102853511637774551) — Sep 23, 2026

## Why it works

**Change what the harness sends, not how hard the model tries.** Asking a model to "preserve tokens and not be wasteful" backfires: Cursor observed that a model told to save tokens grew reluctant to take on ambitious tasks and sometimes quit early, citing the instruction not to waste tokens.

**Measure price-weighted cost per task, not tokens per request.** Every turn resends the entire prefix (tools, instructions, setup, and history), so an edit that trims one request but adds extra turns can raise total cost. Output, uncached input, and cached input are billed at very different rates, and evals alone skew toward hard problems and miss the real request mix.

**Expect removals to win as models improve.** Lists of `DO NOT`, `You must`, and `IMPORTANT` written for weaker models waste prefix tokens on every turn and can even override a user's request because models rank system instructions above user messages. One production team cut roughly two-thirds of its system prompt by replacing commands with plain tool definitions, and a combined pass (prompt trimming, tool offloading, cache layout, sparse line numbers, subagent tuning) cut overall token cost about 7% with no quality drop.

## The Method

1. **Map and baseline rendered requests.** Log per-request usage by billing type and cache hit rate, then inspect *rendered* requests (not templates) to catch duplicated blocks, leaked volatile values, and misordered sections. Rank opportunities by `share of spend × fraction removable ÷ quality risk`.
2. **Audit the system prompt line by line:**
   - **Keep:** product/environment facts the model cannot infer, fixes for quirks actually observed in transcripts, and mode-critical rules.
   - **Rewrite:** commands into plain descriptions, reminders into concrete constraints ("No TODOs, no partial implementations"), and vague quantities into ranges ("generate 20–100 tasks").
   - **Delete:** defaults capable models already follow, text repeating tool schemas, and open-ended checklists (models optimize listed items and drop everything else).
   - **Move:** per-user or per-request context (date, repo state, skill lists) into a user-role setup message *after* the cache boundary.
3. **Offload low-frequency tool definitions.** Tools outside the core set are each needed in under 20% of conversations. Moving non-core schemas out of static context cut tool-description tokens 60%; putting MCP server schemas in per-server folders searchable on demand cut total tokens 46.9% in sessions that used them.
4. **Fix cache prefix layout.** Order requests for the longest byte-identical reusable prefix:
   ```text
   tool definitions → system instructions → [breakpoint] → setup message (skills, subagents, rules, environment) → [breakpoint] → conversation
   ```
   Keep tool order and serialization deterministic, put timestamps/IDs after the boundary, and never rewrite earlier messages except when compacting.

## Caveats / Gotchas

- **Direct safe changes vs. flagged changes:** Ship telemetry, deterministic serialization, cache boundary fixes, writing large tool outputs to files instead of truncating, and preserving reasoning items directly. Gate system-prompt edits, tool offloading, compaction changes, and subagent tuning behind flags and validate on real usage.
- **Traps to avoid:** truncating tool output, dropping reasoning items to save input tokens, offloading a tool the model calls on turn 1, forcing a terser output format than the model was trained on, or switching models mid-conversation.

## How to Apply

- **Code:** Enforce deterministic tool ordering and move all volatile metadata (dates, repo status, dynamic skill lists) behind the prompt-cache breakpoint.
- **Skills:** Replace `MUST` / `NEVER` / `IMPORTANT` lectures with concise definitions and on-demand schema discovery for low-frequency MCP tools.
- **Plan files:** Before optimizing any agent harness, instrument price-weighted per-task cost and inspect rendered API payloads first.
