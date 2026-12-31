---
type: Collected Advice
title: "Eric Zakariasson: Reinventing a repo's SDLC with the Inverted Pyramid of Constraints"
description: A two-phase audit-and-execution prompt that turns a repository into a self-verifying environment for coding agents by pushing recurring guidance up from human review comments and prose rules into types, linters, CI gates, and cleaner APIs.
resource: https://x.com/ericzakariasson/status/2132605256504955043
tags:
  - sdlc
  - agent-workflows
  - prompts
  - static-analysis
  - self-verification
  - rules-ablation
status: stable
sources:
  - id: x-2132605256504955043
    resource: https://x.com/ericzakariasson/status/2132605256504955043
    title: Eric Zakariasson (@ericzakariasson) on X — agent SDLC audit prompt
    author: human:ericzakariasson
    x-ua-post-id: "2132605256504955043"
    x-ua-published-at: 2026-12-14T22:34:49.000Z
    x-ua-author-id: "505835394"
    x-ua-conversation-id: "2132605256504955043"
x-ua-id: eric-zakariasson-agent-sdlc-prompt
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: Eric Zakariasson (@ericzakariasson)
  handle: ericzakariasson
  x_user_id: "505835394"
  actor: human:ericzakariasson
x-ua-posted-at: 2026-12-14T22:34:49.000Z
x-ua-posted-at-basis: x-2132605256504955043
x-ua-latest-source-at: 2026-12-14T22:34:49.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - plan-files
  - hooks
  - skills
  - code
x-ua-why:
  summary: Human review comments are ephemeral and prose rules rot or get ignored; embedding engineering judgment into the repository itself — deleting viral anti-patterns, promoting constraints into APIs/types/linters, giving agents runtime verification harnesses, and ablating stale instruction files — lets every future agent inherit a cleaner, self-correcting environment without human babysitting.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/eric-zakariasson-agent-sdlc-prompt.png
  alt: Dithered blue ink drawing of an inverted stepped pyramid of mechanical constraint tiers topped by interlocking gears and a pink-highlighted gauge needle, tapering down to a tiny memo slip.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2132605256504955043
    posted-at: 2026-12-14T22:34:49.000Z
    recorded-at: 2026-12-30
    author: human:ericzakariasson
    why: Embedding engineering judgment into the codebase, static checks, and runtime verification tools beats accumulating prose rules or repeating human PR comments.
x-ua-relations:
  - type: see_also
    id: eric-zakariasson-agent-harness-token-efficiency
    path: /hooks-and-skills/eric-zakariasson-agent-harness-token-efficiency.md
    note: Companion Cursor guidance on fixing the harness environment instead of nagging the model in prose
  - type: see_also
    id: poteto-determinism-over-software-factory
    path: /agent-evals/poteto-determinism-over-software-factory.md
    note: Shared emphasis on deterministic mechanical gates over advisory instructions
---

# Eric Zakariasson: Reinventing a repo's SDLC with the Inverted Pyramid of Constraints

Sources:

- [Eric Zakariasson (@ericzakariasson) on X](https://x.com/ericzakariasson/status/2132605256504955043) — Dec 14, 2026

## Why it works

- Coding agents learn overwhelmingly from the files neighboring their edit: if a repo contains `eslint-disable`, `@ts-ignore`, or legacy workarounds, agents copy and spread those anti-patterns even when `AGENTS.md` tells them not to.
- Treating the repository like a "commercial kitchen" puts judgment into the environment itself via the **Inverted Pyramid of Constraints** (strongest to weakest):
  1. **Codebase architecture and APIs** — make the right approach natural and the wrong one hard or impossible to express.
  2. **Static analysis, types, linters, and CI gates** — mechanically reject defined anti-patterns.
  3. **Agent rules and skills** (`AGENTS.md`, `.cursor/rules`, `CLAUDE.md`) — advisory prose for genuine judgment calls only; rots quickly and can be ignored.
  4. **Human review comments** — ephemeral and unscalable; never leave a recurring correction here.
- Pairing cleanup with concrete runtime verification ("giving agents hands and eyes" instead of leaving them a "brain in a vat") and explicit rule ablation stops teams from mistaking longer instruction files for higher reliability.

## The Two-Phase Audit & Execution Prompt

### Phase 1: Grounded Repository Audit (cite concrete files, counts, and examples)

1. **Shape the Codebase Agents Inherit (Codebase as Memory)** — Search for lint/type suppressions (`eslint-disable`, `@ts-ignore`, `@ts-expect-error`, `#[allow(...)]`, `# noqa`), trace recent reverts/fixups back to the neighboring example that led the agent astray, and list the top 3–5 legacy patterns to delete or ban.
2. **Give Agents Hands and Eyes (Self-Verification)** — Audit where agents edit blind; design one concrete verification path (preferring a small driving CLI and concise entry-point map over walls of prose) with domain-appropriate evidence (user-flow video/screenshots + traces for web/UI, golden fixtures for pipelines, telemetry for services).
3. **Selective Formal Verification & Property Testing** — Target only state-heavy flows (sync, billing, auth, distributed state) and intricate core algorithms (skip simple CRUD/UI); propose layered checks (property-based testing, TLA+/Alloy/P, Kani/Verus/CBMC/Dafny/Lean) plus visual statecharts for review.
4. **Audit and Ablate Agent Rules & Skills** — Flag stale, contradictory, or linter-duplicated rules; promote mechanical rules up the pyramid; pick 1–3 high-cost rules and run a with-vs-without ablation test to prove whether they earn their tokens or should be deleted.
5. **Propose One Small, High-Trust Feedback Loop** — Either a triage-to-evidence loop (ingest bug → reproduce via harness → fix with evidence → check post-release signals) or a narrow autonomous lane on a bounded subsystem, plus the meta-loop feeding failures back into API/CI upgrades.

### Phase 2: Execution Rules

1. Specify the proof artifact before editing code, then produce it when done.
2. Eliminate anti-patterns completely when adding a lint/static check — clean up all existing violations and enforce in CI with zero suppressions left behind.
3. Never add prose when a mechanical check works.
4. Cold-start test any new verification CLI or feature map from scratch.
5. Ship in small, reviewable slices ordered by leverage vs. effort.

## How to Apply

- Run Phase 1 in `audit + propose plan, then wait` mode on a real repo before writing new rules; you will usually find viral suppressions and missing runtime verification paths that have far higher leverage than another paragraph in `AGENTS.md`.
- Whenever a PR review comment repeats twice, move it up the pyramid: first ask whether an API shape or lint rule can make the mistake impossible before touching prose instructions.
